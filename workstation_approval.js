import { ErrorGuard } from "../../core/error_guard.js";

export class WorkstationApproval {
  constructor({ localization, form, idInput, noteInput, message }) {
    this.localization = localization;
    this.form = form;
    this.idInput = idInput;
    this.noteInput = noteInput;
    this.message = message;
  }

  init() {
    this.form?.addEventListener("submit", (event) => {
      event.preventDefault();
      ErrorGuard.safeAsync("workstation.queue", () => this.queueApproval(), null);
    });
  }

  async queueApproval() {
    const workstationId = this.idInput?.value?.trim();
    if (!workstationId) {
      this.setMessage("workstation.invalid", "is-danger");
      return;
    }
    const payload = {
      workstationId,
      note: this.noteInput?.value?.trim() || "",
      status: "pending_manual_vip_review",
      createdAt: new Date().toISOString()
    };

    if (window.firebase?.firestore) {
      await window.firebase.firestore().collection("workstationApprovals").add(payload);
    } else {
      const queue = JSON.parse(localStorage.getItem("tsecurity.workstationQueue") || "[]");
      queue.push(payload);
      localStorage.setItem("tsecurity.workstationQueue", JSON.stringify(queue));
    }
    this.setMessage("workstation.queued", "is-ok");
    this.form.reset();
  }

  setMessage(key, className) {
    this.message.textContent = this.localization.t(key);
    this.message.className = `inline-message ${className}`;
  }
}

