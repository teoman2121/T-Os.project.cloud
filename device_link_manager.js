import { ErrorGuard } from "../../core/error_guard.js";

export class DeviceLinkManager {
  constructor({
    localization,
    video,
    placeholder,
    cameraStatus,
    pairingCode,
    generatePairButton,
    startCameraButton,
    stopCameraButton,
    createInviteButton,
    connectRemoteButton,
    localSignalOutput,
    remoteSignalInput,
    message
  }) {
    this.localization = localization;
    this.video = video;
    this.placeholder = placeholder;
    this.cameraStatus = cameraStatus;
    this.pairingCode = pairingCode;
    this.generatePairButton = generatePairButton;
    this.startCameraButton = startCameraButton;
    this.stopCameraButton = stopCameraButton;
    this.createInviteButton = createInviteButton;
    this.connectRemoteButton = connectRemoteButton;
    this.localSignalOutput = localSignalOutput;
    this.remoteSignalInput = remoteSignalInput;
    this.message = message;
    this.stream = null;
    this.peer = null;
    this.currentPairingCode = "------";
  }

  init() {
    this.generatePairButton?.addEventListener("click", () =>
      ErrorGuard.safeSync("link.generatePairingCode", () => this.generatePairingCode(), null)
    );
    this.startCameraButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("link.startCamera", () => this.startCamera(), null)
    );
    this.stopCameraButton?.addEventListener("click", () =>
      ErrorGuard.safeSync("link.stopCamera", () => this.stopCamera(), null)
    );
    this.createInviteButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("link.createInvite", () => this.createInvite(), null)
    );
    this.connectRemoteButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("link.connectRemote", () => this.connectRemote(), null)
    );
    this.generatePairingCode();
  }

  generatePairingCode() {
    const code = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join("");
    this.currentPairingCode = code;
    this.pairingCode.textContent = code;
    this.setMessage("link.pairGenerated", "is-ok");
  }

  async startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.setMessage("link.cameraUnsupported", "is-warn");
      return;
    }
    this.stream = await navigator.mediaDevices
      .getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "environment"
        },
        audio: false
      })
      .catch((error) => {
        ErrorGuard.report("link.cameraPermission", error);
        return null;
      });

    if (!this.stream) {
      this.setMessage("link.cameraDenied", "is-warn");
      return;
    }

    this.video.srcObject = this.stream;
    this.placeholder.hidden = true;
    this.cameraStatus.textContent = this.localization.t("link.live");
    this.cameraStatus.classList.add("is-live");
    this.setMessage("link.cameraLive", "is-ok");
  }

  stopCamera() {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
    this.video.srcObject = null;
    this.placeholder.hidden = false;
    this.cameraStatus.textContent = this.localization.t("link.offline");
    this.cameraStatus.classList.remove("is-live");
    this.closePeer();
    this.setMessage("link.cameraStopped", "is-warn");
  }

  async createInvite() {
    const payload = {
      type: "tsecurity-device-link-invite",
      version: "0.1",
      pairingCode: this.currentPairingCode,
      camera: Boolean(this.stream),
      consent: "visible-user-approved",
      createdAt: new Date().toISOString()
    };

    if (window.RTCPeerConnection) {
      this.closePeer();
      this.peer = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
      });
      this.stream?.getTracks().forEach((track) => this.peer.addTrack(track, this.stream));
      this.peer.createDataChannel("tsecurity-control");
      const offer = await this.peer.createOffer();
      await this.peer.setLocalDescription(offer);
      payload.offer = offer;
    }

    this.localSignalOutput.value = JSON.stringify(payload, null, 2);
    this.setMessage("link.inviteReady", "is-ok");
  }

  async connectRemote() {
    const raw = this.remoteSignalInput.value.trim();
    if (!raw) {
      this.setMessage("link.remoteMissing", "is-danger");
      return;
    }

    let payload = null;
    try {
      payload = JSON.parse(raw);
    } catch (error) {
      ErrorGuard.report("link.remoteJson", error);
      this.setMessage("link.remoteInvalid", "is-danger");
      return;
    }

    if (!payload.consent || !String(payload.consent).includes("visible")) {
      this.setMessage("link.consentRequired", "is-danger");
      return;
    }

    if (!window.RTCPeerConnection || !payload.offer) {
      this.setMessage("link.remoteQueued", "is-ok");
      return;
    }

    this.closePeer();
    this.peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
    });
    await this.peer.setRemoteDescription(payload.offer);
    const answer = await this.peer.createAnswer();
    await this.peer.setLocalDescription(answer);
    this.localSignalOutput.value = JSON.stringify(
      {
        type: "tsecurity-device-link-answer",
        version: "0.1",
        pairingCode: payload.pairingCode || this.currentPairingCode,
        consent: "visible-user-approved",
        answer,
        createdAt: new Date().toISOString()
      },
      null,
      2
    );
    this.setMessage("link.answerReady", "is-ok");
  }

  closePeer() {
    if (this.peer) {
      this.peer.close();
      this.peer = null;
    }
  }

  setMessage(key, className) {
    this.message.textContent = this.localization.t(key);
    this.message.className = `inline-message ${className}`;
  }
}
