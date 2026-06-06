package com.tsecurity.device

import android.app.admin.DevicePolicyManager
import android.content.ComponentName
import android.content.Context
import android.media.AudioManager
import android.media.ToneGenerator
import android.webkit.JavascriptInterface

class BetaDevicePolicyBridge(
    private val context: Context,
    private val adminReceiver: ComponentName
) {
    @JavascriptInterface
    fun lockNow(): Boolean {
        return try {
            val manager = context.getSystemService(Context.DEVICE_POLICY_SERVICE) as? DevicePolicyManager
                ?: return false
            if (!manager.isAdminActive(adminReceiver)) return false
            manager.lockNow()
            true
        } catch (error: Throwable) {
            false
        }
    }

    @JavascriptInterface
    fun playAlertSound(): Boolean {
        return try {
            val tone = ToneGenerator(AudioManager.STREAM_ALARM, 80)
            tone.startTone(ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD, 700)
            true
        } catch (error: Throwable) {
            false
        }
    }
}
