import { ErrorGuard } from "../../core/error_guard.js";

export class TaccsAuth {
  constructor({ localization, form, emailInput, passwordInput, message, authState, botVerifier }) {
    this.localization = localization;
    this.form = form;
    this.emailInput = emailInput;
    this.passwordInput = passwordInput;
    this.message = message;
    this.authState = authState;
    this.botVerifier = botVerifier;
  }

  init() {
    this.form?.addEventListener("submit", (event) => {
      event.preventDefault();
      ErrorGuard.safeAsync("auth.signIn", () => this.signIn(), null);
    });
  }

  async signIn() {
    const email = this.emailInput?.value?.trim() || "";
    const password = this.passwordInput?.value || "";
    if (!this.isValidEmail(email) || password.length < 6) {
      this.setMessage("auth.invalid", "is-danger");
      return;
    }
    if (!this.botVerifier?.isVerified()) {
      this.setMessage("auth.botInvalid", "is-danger");
      this.botVerifier?.generate();
      return;
    }

    const session = await this.openSession(email, password);
    localStorage.setItem("tsecurity.session", JSON.stringify(session));

    this.authState.textContent = this.localization.t("auth.signedIn");
    this.authState.classList.add("is-ok");
    this.setMessage("auth.sessionOpened", "is-ok");
    this.form.reset();
    this.botVerifier?.generate();
  }

  async openSession(email, password) {
    try {
      if (window.firebase?.auth) {
        const credential = await window.firebase.auth().signInWithEmailAndPassword(email, password);
        return {
          email: credential.user?.email || email,
          provider: "firebase",
          openedAt: new Date().toISOString()
        };
      }
    } catch (error) {
      ErrorGuard.report("auth.firebaseSignIn", error);
    }
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    return {
      email,
      provider: "beta-local",
      openedAt: new Date().toISOString()
    };
  }

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  setMessage(key, className) {
    this.message.textContent = this.localization.t(key);
    this.message.className = `inline-message ${className}`;
  }
}
