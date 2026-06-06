import { ErrorGuard } from "../../core/error_guard.js";

export class CloudDashboard {
  constructor({ localization, container }) {
    this.localization = localization;
    this.container = container;
    this.items = [
      { icon: "F", title: "cloud.files", description: "cloud.filesDesc" },
      { icon: "P", title: "cloud.photos", description: "cloud.photosDesc" },
      { icon: "B", title: "cloud.backups", description: "cloud.backupsDesc" },
      { icon: "S", title: "cloud.security", description: "cloud.securityDesc" }
    ];
  }

  init() {
    this.render();
    window.addEventListener("tsecurity:languagechange", () =>
      ErrorGuard.safeSync("cloud.render", () => this.render(), null)
    );
  }

  render() {
    if (!this.container) return;
    this.container.innerHTML = this.items
      .map(
        (item) => `
          <article class="cloud-tile">
            <div class="cloud-icon" aria-hidden="true">${item.icon}</div>
            <h3>${this.localization.t(item.title)}</h3>
            <p>${this.localization.t(item.description)}</p>
          </article>
        `
      )
      .join("");
  }
}

