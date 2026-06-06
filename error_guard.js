export class ErrorGuard {
  static safeSync(scope, action, fallback = null) {
    try {
      return action();
    } catch (error) {
      ErrorGuard.report(scope, error);
      return fallback;
    }
  }

  static async safeAsync(scope, action, fallback = null) {
    try {
      return await action();
    } catch (error) {
      ErrorGuard.report(scope, error);
      return fallback;
    }
  }

  static report(scope, error) {
    const payload = {
      scope,
      message: error?.message || "Unknown beta error",
      time: new Date().toISOString()
    };
    console.warn("[T-Security beta]", payload);
    window.dispatchEvent(new CustomEvent("tsecurity:error", { detail: payload }));
  }
}

