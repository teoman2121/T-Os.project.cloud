import { ErrorGuard } from "../../core/error_guard.js";

export class DeviceControl {
  constructor({ localization, lockButton, soundButton, message }) {
    this.localization = localization;
    this.lockButton = lockButton;
    this.soundButton = soundButton;
    this.message = message;
  }

  init() {
    this.lockButton?.addEventListener("click", () =>
      ErrorGuard.safeSync("device.lock", () => this.lockDevice(), null)
    );
    this.soundButton?.addEventListener("click", () =>
      ErrorGuard.safeAsync("device.sound", () => this.playSound(), null)
    );
  }

  lockDevice() {
    try {
      if (window.AndroidDevicePolicy?.lockNow) {
        window.AndroidDevicePolicy.lockNow();
        this.setMessage("device.lock", "is-ok");
        return;
      }
      this.setMessage("device.lockUnsupported", "is-warn");
    } catch (error) {
      ErrorGuard.report("device.lock.bridge", error);
      this.setMessage("device.lockUnsupported", "is-warn");
    }
  }

  async playSound() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        this.setMessage("device.soundBlocked", "is-warn");
        return;
      }
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.2, context.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.45);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.5);
      this.setMessage("device.soundPlayed", "is-ok");
    } catch (error) {
      ErrorGuard.report("device.sound.audio", error);
      this.setMessage("device.soundBlocked", "is-warn");
    }
  }

  setMessage(key, className) {
    this.message.textContent = this.localization.t(key);
    this.message.className = `inline-message ${className}`;
  }
}

