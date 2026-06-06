import { ErrorGuard } from "../../core/error_guard.js";

export class BotVerifier {
  constructor({ localization, questionNode, answerInput, refreshButton }) {
    this.localization = localization;
    this.questionNode = questionNode;
    this.answerInput = answerInput;
    this.refreshButton = refreshButton;
    this.expectedAnswer = 0;
  }

  init() {
    this.refreshButton?.addEventListener("click", () =>
      ErrorGuard.safeSync("bot.refresh", () => this.generate(), null)
    );
    this.generate();
  }

  generate() {
    const left = this.randomInt(3, 19);
    const right = this.randomInt(2, 17);
    this.expectedAnswer = left + right;
    if (this.questionNode) {
      this.questionNode.textContent = this.localization.t("auth.botQuestion", { left, right });
    }
    if (this.answerInput) {
      this.answerInput.value = "";
    }
  }

  isVerified() {
    const answer = Number(this.answerInput?.value);
    return Number.isFinite(answer) && answer === this.expectedAnswer;
  }

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
