import { remoteResources } from "./config/firebase_config.js";
import { ErrorGuard } from "./core/error_guard.js";
import { LocalizationManager } from "./i18n/localization_manager.js";
import { BotVerifier } from "./modules/auth/bot_verifier.js";
import { TaccsAuth } from "./modules/auth/taccs_auth.js";
import { CloudDashboard } from "./modules/dashboard/cloud_dashboard.js";
import { DeviceControl } from "./modules/device/device_control.js";
import { DeviceLinkManager } from "./modules/device_link/device_link_manager.js";
import { FindMyDevice } from "./modules/find_device/find_my_device.js";
import { SubscriptionManager } from "./modules/subscription/subscription_manager.js";
import { WorkstationApproval } from "./modules/workstation/workstation_approval.js";

const $ = (selector) => document.querySelector(selector);

function initNavigation() {
  document.querySelectorAll(".rail-item").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".rail-item").forEach((item) => item.classList.remove("is-active"));
      document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("is-active"));
      button.classList.add("is-active");
      document.getElementById(button.dataset.target)?.classList.add("is-active");
    });
  });
}

async function bootstrap() {
  const localization = new LocalizationManager({
    remoteUrl: remoteResources.languagesUrl,
    languageSelect: $("#languageSelect"),
    defaultLanguage: "en"
  });
  await localization.init();

  initNavigation();

  const botVerifier = new BotVerifier({
    localization,
    questionNode: $("#botQuestion"),
    answerInput: $("#botAnswerInput"),
    refreshButton: $("#refreshBotButton")
  });
  botVerifier.init();

  new TaccsAuth({
    localization,
    form: $("#authForm"),
    emailInput: $("#emailInput"),
    passwordInput: $("#passwordInput"),
    message: $("#authMessage"),
    authState: $("#authState"),
    botVerifier
  }).init();

  new CloudDashboard({
    localization,
    container: $("#cloudGrid")
  }).init();

  new DeviceLinkManager({
    localization,
    video: $("#localCameraPreview"),
    placeholder: $("#cameraPlaceholder"),
    cameraStatus: $("#cameraStatus"),
    pairingCode: $("#pairingCode"),
    generatePairButton: $("#generatePairButton"),
    startCameraButton: $("#startCameraButton"),
    stopCameraButton: $("#stopCameraButton"),
    createInviteButton: $("#createInviteButton"),
    connectRemoteButton: $("#connectRemoteButton"),
    localSignalOutput: $("#localSignalOutput"),
    remoteSignalInput: $("#remoteSignalInput"),
    message: $("#deviceLinkMessage")
  }).init();

  new DeviceControl({
    localization,
    lockButton: $("#lockDeviceButton"),
    soundButton: $("#playSoundButton"),
    message: $("#deviceMessage")
  }).init();

  new FindMyDevice({
    localization,
    locateButton: $("#locateDeviceButton"),
    ringButton: $("#ringFindDeviceButton"),
    locationNode: $("#findLocation"),
    messageNode: $("#findMessage")
  }).init();

  new SubscriptionManager({
    localization,
    summaryContainer: $("#storageSummary"),
    planContainer: $("#planGrid")
  }).init();

  new WorkstationApproval({
    localization,
    form: $("#workstationForm"),
    idInput: $("#workstationIdInput"),
    noteInput: $("#workstationNoteInput"),
    message: $("#workstationMessage")
  }).init();
}

ErrorGuard.safeAsync("app.bootstrap", bootstrap, null);
