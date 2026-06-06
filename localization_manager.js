import { ErrorGuard } from "../core/error_guard.js";

const RTL_LANGUAGES = new Set(["ar", "fa", "he", "ur"]);

const BUILT_IN_FALLBACK = {
  version: "0.1.0",
  defaultLanguage: "en",
  languages: {
    en: {
      name: "English",
      nativeName: "English",
      direction: "ltr",
      strings: {
        "app.title": "T-Security Ecosystem",
        "language.select": "Language",
        "auth.signedOut": "Signed out",
        "auth.signedIn": "Verified session",
        "nav.auth": "T.accs",
        "nav.cloud": "Cloud",
        "nav.deviceLink": "Device Link",
        "nav.findDevice": "Find My Device",
        "nav.device": "Device",
        "nav.plus": "Plus",
        "nav.workstation": "Workstation",
        "auth.kicker": "Secure account",
        "auth.title": "T.accs sign in",
        "auth.email": "Email",
        "auth.password": "Password",
        "auth.signIn": "Sign in and verify",
        "auth.botTitle": "Bot verification",
        "auth.botAnswer": "Answer",
        "auth.botRefresh": "Refresh",
        "auth.botQuestion": "{left} + {right} = ?",
        "auth.ready": "Ready for verified access.",
        "auth.invalid": "Enter a valid email and at least 6 password characters.",
        "auth.botInvalid": "Complete bot verification first.",
        "auth.sessionOpened": "Account session opened. No code was sent.",
        "auth.verificationSent": "Verification email flow completed safely.",
        "cloud.kicker": "T-Security Cloud",
        "cloud.title": "Cloud dashboard",
        "cloud.files": "Files",
        "cloud.photos": "Photos",
        "cloud.backups": "Backups",
        "cloud.security": "Security",
        "cloud.filesDesc": "Encrypted file vault",
        "cloud.photosDesc": "Protected media sync",
        "cloud.backupsDesc": "Device backup center",
        "cloud.securityDesc": "Account protection",
        "link.kicker": "Device-to-device",
        "link.title": "Live camera link",
        "link.cameraStandby": "Camera standby",
        "link.consent": "Camera opens only after visible user permission.",
        "link.offline": "Offline",
        "link.live": "Live",
        "link.mode": "Consent mode",
        "link.visibleOnly": "Visible camera monitoring only",
        "link.generate": "Generate pairing code",
        "link.startCamera": "Start camera",
        "link.stopCamera": "Stop camera",
        "link.localSignal": "Local invite",
        "link.remoteSignal": "Remote answer / invite",
        "link.createInvite": "Create secure invite",
        "link.connect": "Connect remote device",
        "link.ready": "Device link is ready in beta-safe mode.",
        "link.pairGenerated": "Pairing code generated.",
        "link.cameraUnsupported": "Camera is not supported in this environment.",
        "link.cameraDenied": "Camera permission was not granted.",
        "link.cameraLive": "Camera stream is live and visible.",
        "link.cameraStopped": "Camera stream stopped.",
        "link.inviteReady": "Secure invite is ready.",
        "link.remoteMissing": "Paste a remote invite or answer first.",
        "link.remoteInvalid": "Remote signal is not valid JSON.",
        "link.consentRequired": "Remote device must include visible consent.",
        "link.remoteQueued": "Remote signal accepted for Firebase/WebRTC beta flow.",
        "link.answerReady": "Remote answer is ready.",
        "find.kicker": "Find My Device",
        "find.title": "Live device locator",
        "find.status": "Last known status",
        "find.secure": "Device protected",
        "find.location": "Location",
        "find.unknown": "Waiting for location permission",
        "find.locate": "Locate device",
        "find.ring": "Ring device",
        "find.ready": "Find My Device is ready in beta-safe mode.",
        "find.unsupported": "Location is not supported in this environment.",
        "find.permission": "Location permission was not granted.",
        "find.located": "Device location acquired.",
        "find.ringing": "Device ring signal started.",
        "find.soundBlocked": "Ring signal could not start here.",
        "device.kicker": "Beta controls",
        "device.title": "Device control",
        "device.lock": "Lock device",
        "device.sound": "Play alert sound",
        "device.ready": "Device controls are in beta-safe mode.",
        "device.lockUnsupported": "Locking requires Android DevicePolicyManager.",
        "device.soundPlayed": "Alert sound played.",
        "device.soundBlocked": "Sound could not start in this environment.",
        "plus.kicker": "Storage plans",
        "plus.title": "Subscription and Plus",
        "plus.used": "{used} GB of {total} GB used",
        "plus.standard": "Standard",
        "plus.plus": "Plus",
        "plus.package": "{size} GB package",
        "plus.active": "Active plan",
        "plus.upgrade": "Upgrade ready",
        "workstation.kicker": "Manual VIP approval",
        "workstation.title": "Workstation approval",
        "workstation.id": "Workstation ID",
        "workstation.note": "Approval note",
        "workstation.request": "Request VIP approval",
        "workstation.ready": "Waiting for a workstation request.",
        "workstation.invalid": "Enter a workstation ID.",
        "workstation.queued": "VIP approval request is queued for manual review.",
        "beta.notice": "Beta build. Some controls may degrade gracefully."
      }
    },
    tr: {
      name: "Turkish",
      nativeName: "Turkce",
      direction: "ltr",
      strings: {
        "app.title": "T-Security Ekosistemi",
        "language.select": "Dil",
        "auth.signedOut": "Oturum kapali",
        "auth.signedIn": "Dogrulanmis oturum",
        "nav.auth": "T.accs",
        "nav.cloud": "Bulut",
        "nav.deviceLink": "Cihaz Baglantisi",
        "nav.findDevice": "Cihazimi Bul",
        "nav.device": "Cihaz",
        "nav.plus": "Plus",
        "nav.workstation": "Workstation",
        "auth.kicker": "Guvenli hesap",
        "auth.title": "T.accs girisi",
        "auth.email": "E-posta",
        "auth.password": "Sifre",
        "auth.signIn": "Giris yap ve dogrula",
        "auth.botTitle": "Bot dogrulama",
        "auth.botAnswer": "Cevap",
        "auth.botRefresh": "Yenile",
        "auth.botQuestion": "{left} + {right} = ?",
        "auth.ready": "Dogrulanmis erisim icin hazir.",
        "auth.invalid": "Gecerli e-posta ve en az 6 karakterli sifre gir.",
        "auth.botInvalid": "Once bot dogrulamasini tamamla.",
        "auth.sessionOpened": "Hesap oturumu acildi. Kod gonderilmedi.",
        "auth.verificationSent": "Dogrulama e-postasi akisi guvenle tamamlandi.",
        "cloud.kicker": "T-Security Bulut",
        "cloud.title": "Bulut paneli",
        "cloud.files": "Dosyalar",
        "cloud.photos": "Fotograflar",
        "cloud.backups": "Yedekler",
        "cloud.security": "Guvenlik",
        "cloud.filesDesc": "Sifreli dosya kasasi",
        "cloud.photosDesc": "Korumali medya esitleme",
        "cloud.backupsDesc": "Cihaz yedek merkezi",
        "cloud.securityDesc": "Hesap korumasi",
        "link.kicker": "Cihazdan cihaza",
        "link.title": "Canli kamera baglantisi",
        "link.cameraStandby": "Kamera beklemede",
        "link.consent": "Kamera sadece gorunur kullanici izniyle acilir.",
        "link.offline": "Cevrimdisi",
        "link.live": "Canli",
        "link.mode": "Riza modu",
        "link.visibleOnly": "Sadece gorunur kamera izleme",
        "link.generate": "Eslesme kodu uret",
        "link.startCamera": "Kamerayi baslat",
        "link.stopCamera": "Kamerayi durdur",
        "link.localSignal": "Yerel davet",
        "link.remoteSignal": "Uzak cevap / davet",
        "link.createInvite": "Guvenli davet olustur",
        "link.connect": "Uzak cihaza baglan",
        "link.ready": "Cihaz baglantisi beta guvenli modda hazir.",
        "link.pairGenerated": "Eslesme kodu uretildi.",
        "link.cameraUnsupported": "Bu ortamda kamera desteklenmiyor.",
        "link.cameraDenied": "Kamera izni verilmedi.",
        "link.cameraLive": "Kamera akisi canli ve gorunur.",
        "link.cameraStopped": "Kamera akisi durduruldu.",
        "link.inviteReady": "Guvenli davet hazir.",
        "link.remoteMissing": "Once uzak davet veya cevap yapistir.",
        "link.remoteInvalid": "Uzak sinyal gecerli JSON degil.",
        "link.consentRequired": "Uzak cihaz gorunur riza icermeli.",
        "link.remoteQueued": "Uzak sinyal Firebase/WebRTC beta akisi icin kabul edildi.",
        "link.answerReady": "Uzak cevap hazir.",
        "find.kicker": "Cihazimi Bul",
        "find.title": "Canli cihaz konumu",
        "find.status": "Son bilinen durum",
        "find.secure": "Cihaz korumada",
        "find.location": "Konum",
        "find.unknown": "Konum izni bekleniyor",
        "find.locate": "Cihazi bul",
        "find.ring": "Cihazi caldir",
        "find.ready": "Cihazimi Bul beta guvenli modda hazir.",
        "find.unsupported": "Bu ortamda konum desteklenmiyor.",
        "find.permission": "Konum izni verilmedi.",
        "find.located": "Cihaz konumu alindi.",
        "find.ringing": "Cihaz caldirma sinyali baslatildi.",
        "find.soundBlocked": "Bu ortamda caldirma baslatilamadi.",
        "device.kicker": "Beta kontroller",
        "device.title": "Cihaz kontrolu",
        "device.lock": "Cihazi kilitle",
        "device.sound": "Uyari sesi cal",
        "device.ready": "Cihaz kontrolleri beta guvenli modda.",
        "device.lockUnsupported": "Kilitleme icin Android DevicePolicyManager gerekir.",
        "device.soundPlayed": "Uyari sesi calindi.",
        "device.soundBlocked": "Bu ortamda ses baslatilamadi.",
        "plus.kicker": "Depolama paketleri",
        "plus.title": "Abonelik ve Plus",
        "plus.used": "{used} GB / {total} GB kullanildi",
        "plus.standard": "Standard",
        "plus.plus": "Plus",
        "plus.package": "{size} GB paketi",
        "plus.active": "Aktif paket",
        "plus.upgrade": "Yukseltmeye hazir",
        "workstation.kicker": "Manuel VIP onay",
        "workstation.title": "Workstation onayi",
        "workstation.id": "Workstation ID",
        "workstation.note": "Onay notu",
        "workstation.request": "VIP onay iste",
        "workstation.ready": "Workstation istegi bekleniyor.",
        "workstation.invalid": "Workstation ID gir.",
        "workstation.queued": "VIP onay istegi manuel incelemeye alindi.",
        "beta.notice": "Beta surum. Bazi kontroller zarif sekilde yedek moda dusebilir."
      }
    }
  }
};

export class LocalizationManager {
  constructor({ remoteUrl, languageSelect, defaultLanguage = "en" } = {}) {
    this.remoteUrl = remoteUrl;
    this.languageSelect = languageSelect;
    this.defaultLanguage = defaultLanguage;
    this.catalog = BUILT_IN_FALLBACK;
    this.currentLanguage = defaultLanguage;
  }

  async init() {
    const remoteCatalog = await ErrorGuard.safeAsync(
      "i18n.load",
      () => this.loadCatalog(),
      BUILT_IN_FALLBACK
    );
    this.catalog = this.normalizeCatalog(remoteCatalog || BUILT_IN_FALLBACK);
    this.currentLanguage = this.resolveInitialLanguage();
    this.populateLanguageSelect();
    this.applyTranslations(document);
    this.applyDocumentDirection();
  }

  async loadCatalog() {
    if (!this.remoteUrl) {
      return BUILT_IN_FALLBACK;
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(this.remoteUrl, {
        cache: "no-store",
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(`Language catalog failed: ${response.status}`);
      }
      return await response.json();
    } finally {
      window.clearTimeout(timeout);
    }
  }

  normalizeCatalog(rawCatalog) {
    if (rawCatalog?.languages) {
      return this.hydrateCatalog(rawCatalog);
    }
    if (Array.isArray(rawCatalog)) {
      return this.hydrateCatalog({
        version: "0.1.0",
        defaultLanguage: this.defaultLanguage,
        languages: Object.fromEntries(rawCatalog.map((item) => [item.code, item]))
      });
    }
    if (rawCatalog?.documents) {
      return this.fromFirestoreRest(rawCatalog);
    }
    return this.hydrateCatalog(BUILT_IN_FALLBACK);
  }

  fromFirestoreRest(rawCatalog) {
    const languages = {};
    for (const document of rawCatalog.documents || []) {
      const code = document.name?.split("/").pop();
      const fields = document.fields || {};
      if (!code) continue;
      languages[code] = {
        name: fields.name?.stringValue || code,
        nativeName: fields.nativeName?.stringValue || fields.name?.stringValue || code,
        direction: fields.direction?.stringValue || (RTL_LANGUAGES.has(code) ? "rtl" : "ltr"),
        strings: Object.fromEntries(
          Object.entries(fields.strings?.mapValue?.fields || {}).map(([key, value]) => [
            key,
            value.stringValue || ""
          ])
        )
      };
    }
    return this.hydrateCatalog({ version: "0.1.0", defaultLanguage: this.defaultLanguage, languages });
  }

  hydrateCatalog(catalog) {
    const baseStrings =
      catalog.baseStrings ||
      catalog.languages?.[catalog.defaultLanguage || this.defaultLanguage]?.strings ||
      BUILT_IN_FALLBACK.languages.en.strings;
    const languages = Object.fromEntries(
      Object.entries(catalog.languages || {}).map(([code, language]) => [
        code,
        {
          ...language,
          direction: language.direction || (RTL_LANGUAGES.has(code) ? "rtl" : "ltr"),
          strings: {
            ...baseStrings,
            ...(language.strings || {})
          }
        }
      ])
    );
    return {
      ...catalog,
      baseStrings,
      languages
    };
  }

  resolveInitialLanguage() {
    const stored = localStorage.getItem("tsecurity.language");
    const browserCode = navigator.language?.split("-")[0]?.toLowerCase();
    const fallback = this.catalog.defaultLanguage || this.defaultLanguage;
    return [stored, browserCode, fallback, "tr", "en"].find((code) => this.catalog.languages[code]) || "en";
  }

  populateLanguageSelect() {
    if (!this.languageSelect) return;
    const entries = Object.entries(this.catalog.languages).sort((a, b) =>
      a[1].nativeName.localeCompare(b[1].nativeName)
    );
    this.languageSelect.innerHTML = entries
      .map(([code, language]) => `<option value="${code}">${language.nativeName || language.name}</option>`)
      .join("");
    this.languageSelect.value = this.currentLanguage;
    this.languageSelect.addEventListener("change", () => this.setLanguage(this.languageSelect.value));
  }

  setLanguage(code) {
    if (!this.catalog.languages[code]) return;
    this.currentLanguage = code;
    localStorage.setItem("tsecurity.language", code);
    this.applyTranslations(document);
    this.applyDocumentDirection();
    window.dispatchEvent(new CustomEvent("tsecurity:languagechange", { detail: { code } }));
  }

  t(key, params = {}) {
    const current = this.catalog.languages[this.currentLanguage]?.strings || {};
    const fallback = this.catalog.languages.en?.strings || this.catalog.languages.tr?.strings || {};
    const template = current[key] || fallback[key] || key;
    return Object.entries(params).reduce(
      (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
      template
    );
  }

  applyTranslations(scope) {
    scope.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = this.t(node.dataset.i18n);
    });
  }

  applyDocumentDirection() {
    const language = this.catalog.languages[this.currentLanguage] || {};
    document.documentElement.lang = this.currentLanguage;
    document.documentElement.dir = language.direction || (RTL_LANGUAGES.has(this.currentLanguage) ? "rtl" : "ltr");
  }
}
