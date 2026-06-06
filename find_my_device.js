import { ErrorGuard } from "../../core/error_guard.js";

export class FindMyDevice {
  constructor({ localization, locateButton, ringButton, locationNode, messageNode }) {
    this.localization = localization;
    this.locateButton = locateButton;
    this.ringButton = ringButton;
    this.locationNode = locationNode;
    this.messageNode = messageNode;
  }

  init() {
    this.locateButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("find.locate", () => this.locate(), null)
    );
    this.ringButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("find.ring", () => this.ring(), null)
    );
  }

  async locate() {
    if (!navigator.geolocation) {
      this.setMessage("find.unsupported", "is-warn");
      return;
    }

    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 30000
      });
    }).catch((error) => {
      ErrorGuard.report("find.geolocation", error);
      return null;
    });

    if (!position) {
      this.setMessage("find.permission", "is-warn");
      return;
    }

    const lat = position.coords.latitude.toFixed(5);
    const lng = position.coords.longitude.toFixed(5);
    const strong = this.locationNode?.querySelector("strong");
    if (strong) {
      strong.textContent = `${lat}, ${lng}`;
    }
    this.setMessage("find.located", "is-ok");
  }

  async ring() {
    try {
      if (window.AndroidDevicePolicy?.playAlertSound?.()) {
        this.setMessage("find.ringing", "is-ok");
        return;
      }
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        this.setMessage("find.soundBlocked", "is-warn");
        return;
      }
      const context = new AudioContext();
      for (let index = 0; index < 3; index += 1) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "triangle";
        oscillator.frequency.value = 620 + index * 120;
        gain.gain.setValueAtTime(0.0001, context.currentTime + index * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.18, context.currentTime + index * 0.18 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + index * 0.18 + 0.16);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(context.currentTime + index * 0.18);
        oscillator.stop(context.currentTime + index * 0.18 + 0.18);
      }
      this.setMessage("find.ringing", "is-ok");
    } catch (error) {
      ErrorGuard.report("find.ring", error);
      this.setMessage("find.soundBlocked", "is-warn");
    }
  }

  setMessage(key, className) {
    this.messageNode.textContent = this.localization.t(key);
    this.messageNode.className = `inline-message ${className}`;
  }
}
