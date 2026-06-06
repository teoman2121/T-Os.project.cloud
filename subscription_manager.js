import { ErrorGuard } from "../../core/error_guard.js";

export class SubscriptionManager {
  constructor({ localization, summaryContainer, planContainer }) {
    this.localization = localization;
    this.summaryContainer = summaryContainer;
    this.planContainer = planContainer;
    this.usedGb = 1.4;
    this.activeSizeGb = 2;
    this.plans = [
      { key: "plus.standard", size: 2, price: "$0" },
      { key: "plus.plus", size: 10, price: "$2.99" },
      { key: "plus.package", size: 25, price: "$5.99" },
      { key: "plus.package", size: 50, price: "$9.99" },
      { key: "plus.package", size: 100, price: "$14.99" },
      { key: "plus.package", size: 150, price: "$19.99" },
      { key: "plus.package", size: 200, price: "$24.99" }
    ];
  }

  init() {
    this.render();
    window.addEventListener("tsecurity:languagechange", () =>
      ErrorGuard.safeSync("subscription.render", () => this.render(), null)
    );
  }

  render() {
    this.renderSummary();
    this.renderPlans();
  }

  renderSummary() {
    if (!this.summaryContainer) return;
    const usage = Math.min(100, (this.usedGb / this.activeSizeGb) * 100);
    this.summaryContainer.innerHTML = `
      <strong>${this.localization.t("plus.used", { used: this.usedGb, total: this.activeSizeGb })}</strong>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="--usage: ${usage}%"></div>
      </div>
      <p>${Math.round(usage)}%</p>
    `;
  }

  renderPlans() {
    if (!this.planContainer) return;
    this.planContainer.innerHTML = this.plans
      .map((plan) => {
        const title =
          plan.key === "plus.package"
            ? this.localization.t(plan.key, { size: plan.size })
            : this.localization.t(plan.key);
        const state = plan.size === this.activeSizeGb ? "plus.active" : "plus.upgrade";
        return `
          <article class="plan-card">
            <h3>${title}</h3>
            <span class="plan-price">${plan.price}</span>
            <p>${this.localization.t(state)}</p>
          </article>
        `;
      })
      .join("");
  }
}

