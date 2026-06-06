# Device Link and camera monitoring

This beta module is consent-first. Camera monitoring must be visible on the sending device, started by a user action, and stoppable from the same screen.

Suggested Firebase layout:

```text
deviceLinks/{pairingCode}
deviceLinks/{pairingCode}/events/{eventId}
deviceLinks/{pairingCode}/iceCandidates/{candidateId}
```

`deviceLinks/{pairingCode}` should follow `firebase/device-link.schema.json`.

Production flow:

1. Device A signs in and taps `Generate pairing code`.
2. Device A taps `Start camera`, granting the browser or Android camera permission.
3. Device A creates a WebRTC offer and writes it to `deviceLinks/{pairingCode}` with `consent: visible-user-approved`.
4. Device B enters the pairing code, reads the offer, creates an answer, and writes it back.
5. Both devices exchange ICE candidates through the Firebase subcollection.
6. Either device can set `status: stopped`; Device A must stop camera tracks immediately.

Android permissions that are required for a native shell:

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

Do not enable hidden background camera capture. Keep a persistent notification or visible in-app state while streaming.
