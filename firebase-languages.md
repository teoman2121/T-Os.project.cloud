# Firebase languages collection

Use one of these two layouts:

1. Store `firebase/languages.sample.json` in Firebase Storage or Hosting and set `window.T_SECURITY_CONFIG.firebaseLanguagesUrl` before `src/app.js` loads.
2. Store Firestore documents under `languages/{code}` and expose them through the Firestore REST API. `LocalizationManager.fromFirestoreRest()` already understands that shape.

Firestore document shape:

```json
{
  "name": "Turkish",
  "nativeName": "Turkce",
  "direction": "ltr",
  "strings": {
    "app.title": "T-Security Ekosistemi",
    "auth.signIn": "Giris yap ve dogrula"
  },
  "updatedAt": "2026-06-06T00:00:00.000Z"
}
```

The app detects `navigator.language` on web and `Locale.getDefault()` on Android. If the detected language does not exist, it falls back to English, then Turkish, then the first available language. Missing keys inherit `baseStrings`, so adding the 36th language can be done by adding a new Firebase language object without publishing a new app build.
