package com.tsecurity.core.i18n

import android.content.Context
import android.content.res.Configuration
import android.os.Build
import java.util.Locale

object LocaleHelper {
    private const val PREFS = "tsecurity_locale"
    private const val SELECTED_LANGUAGE = "selected_language"
    private val supportedFallback = setOf(
        "en", "tr", "de", "fr", "es", "it", "pt", "nl", "ru", "uk", "ar", "fa",
        "he", "zh", "ja", "ko", "hi", "ur", "bn", "id", "ms", "vi", "th", "pl",
        "ro", "el", "cs", "sv", "da", "no", "fi", "hu", "bg", "sr", "az"
    )

    fun wrap(context: Context, remoteLanguages: Set<String> = supportedFallback): Context {
        val saved = getSavedLanguage(context)
        val device = Locale.getDefault().language.lowercase(Locale.ROOT)
        val selected = when {
            !saved.isNullOrBlank() && remoteLanguages.contains(saved) -> saved
            remoteLanguages.contains(device) -> device
            remoteLanguages.contains("en") -> "en"
            remoteLanguages.contains("tr") -> "tr"
            else -> remoteLanguages.firstOrNull() ?: "en"
        }
        return updateResources(context, selected)
    }

    fun setLocale(context: Context, languageCode: String, remoteLanguages: Set<String>): Context {
        val selected = if (remoteLanguages.contains(languageCode)) languageCode else "en"
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putString(SELECTED_LANGUAGE, selected)
            .apply()
        return updateResources(context, selected)
    }

    private fun getSavedLanguage(context: Context): String? {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getString(SELECTED_LANGUAGE, null)
    }

    private fun updateResources(context: Context, languageCode: String): Context {
        val locale = Locale(languageCode)
        Locale.setDefault(locale)
        val configuration = Configuration(context.resources.configuration)
        configuration.setLocale(locale)
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            context.createConfigurationContext(configuration)
        } else {
            @Suppress("DEPRECATION")
            context.resources.updateConfiguration(configuration, context.resources.displayMetrics)
            context
        }
    }
}
