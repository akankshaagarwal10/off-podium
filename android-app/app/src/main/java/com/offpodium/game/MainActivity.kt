// OffPodium for Android.
// Shows the game from inside the app, and gives it ears and a voice that stay on the phone.
package com.offpodium.game

import android.Manifest
import android.app.Activity
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.speech.tts.Voice
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.util.Locale

class MainActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var ears: Ears
    private lateinit var mouth: Mouth
    private var asked: PermissionRequest? = null

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        web = WebView(this)
        setContentView(web)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true            // progress is saved here, on the phone
        web.settings.mediaPlaybackRequiresUserGesture = false

        val files = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? =
                files.shouldInterceptRequest(r.url)
            // no links out: anything that is not the game itself is refused
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest) =
                r.url.host != "appassets.androidplatform.net"
        }
        // older phones have no recogniser on the phone. They use the game's own private listening, which needs this
        web.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(r: PermissionRequest) = runOnUiThread {
                if (!r.resources.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) { r.deny(); return@runOnUiThread }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
                    r.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE))
                else { asked = r; requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), 8) }
            }
        }
        web.addJavascriptInterface(Sharer(this), "OffPodiumShare")
        ears = Ears(this, web)
        mouth = Mouth(this, web)
        web.addJavascriptInterface(ears, "OffPodiumEars")
        web.addJavascriptInterface(mouth, "OffPodiumMouth")
        web.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
    }

    override fun onRequestPermissionsResult(code: Int, p: Array<out String>, r: IntArray) {
        super.onRequestPermissionsResult(code, p, r)
        val yes = r.isNotEmpty() && r[0] == PackageManager.PERMISSION_GRANTED
        if (code == 8) { asked?.let { if (yes) it.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) else it.deny() }; asked = null }
        else ears.permissionAnswer(yes)
    }
    override fun onPause() { super.onPause(); ears.stop(); mouth.stop(); web.onPause() }
    override fun onResume() { super.onResume(); web.onResume() }
    override fun onDestroy() { ears.close(); mouth.close(); web.destroy(); super.onDestroy() }
}

/** A grown-up pressed Share. Opens the phone's own share sheet with the numbers they can see. */
class Sharer(private val act: Activity) {
    @JavascriptInterface fun text(t: String) = act.runOnUiThread {
        act.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null))
    }
}

/** The ears. Only ever uses the recogniser that runs on the phone. If there is none, ready() is false
 *  and the game falls back to its "I said it" button. There is no fallback to the internet. */
class Ears(private val act: Activity, private val web: WebView) {
    private var rec: SpeechRecognizer? = null
    private var waiting: String? = null
    private var run = 0

    @JavascriptInterface
    fun ready(): Boolean =
        Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && SpeechRecognizer.isOnDeviceRecognitionAvailable(act)

    @JavascriptInterface
    fun start(json: String) = act.runOnUiThread {
        if (act.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            waiting = json
            act.requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), 7)
        } else listen(json)
    }

    @JavascriptInterface
    fun stop() = act.runOnUiThread { run++; rec?.cancel() }

    fun permissionAnswer(yes: Boolean) {
        val j = waiting; waiting = null
        if (j != null) { if (yes) listen(j) else tell("error", "permission") }
    }
    fun close() { rec?.destroy(); rec = null }

    private fun listen(json: String) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || !ready()) { tell("error", "missing"); return }
        val o = JSONObject(json); val me = ++run
        val r = rec ?: SpeechRecognizer.createOnDeviceSpeechRecognizer(act).also { rec = it }
        r.setRecognitionListener(object : RecognitionListener {
            fun on(b: () -> Unit) { if (me == run) b() }
            override fun onRmsChanged(db: Float) = on { tell("level", (((db + 2f) / 12f).coerceIn(0f, 1f)).toString()) }
            override fun onPartialResults(b: Bundle?) = on { words(b)?.let { tell("partial", it) } }
            override fun onResults(b: Bundle?) = on { tell("final", words(b) ?: "") }
            override fun onError(e: Int) = on {
                tell("error", when (e) {
                    SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> "permission"
                    SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED, SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE -> "language"
                    else -> "nothing"
                })
            }
            override fun onReadyForSpeech(p: Bundle?) {}
            override fun onBeginningOfSpeech() {}
            override fun onBufferReceived(b: ByteArray?) {}
            override fun onEndOfSpeech() {}
            override fun onEvent(t: Int, p: Bundle?) {}
        })
        val i = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, o.optString("lang", "en-IN"))
            .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
            .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
        val h = o.optJSONArray("hints")
        if (Build.VERSION.SDK_INT >= 33 && h != null)
            i.putStringArrayListExtra(RecognizerIntent.EXTRA_BIASING_STRINGS, ArrayList((0 until h.length()).map { h.getString(it) }))
        r.startListening(i)
    }
    private fun words(b: Bundle?) = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull()
    private fun tell(type: String, d: String) =
        web.evaluateJavascript("OffPodiumHeard(${JSONObject.quote(type)},${JSONObject.quote(d)})", null)
}

/** The voice. Only uses voices saved on the phone. */
class Mouth(private val act: Activity, private val web: WebView) {
    @Volatile private var voices: List<Voice> = emptyList()
    private val tts: TextToSpeech = TextToSpeech(act) { if (it == TextToSpeech.SUCCESS) load() }

    private fun load() = act.runOnUiThread {
        voices = (tts.voices ?: emptySet()).filter {
            !it.isNetworkConnectionRequired && !it.features.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)
        }
        tts.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(id: String) {}
            override fun onDone(id: String) = said(id)
            @Deprecated("old name") override fun onError(id: String) = said(id)
        })
    }
    private fun pick(lang: String): Voice? {
        val l = Locale.forLanguageTag(lang)
        return voices.firstOrNull { it.locale.language == l.language && it.locale.country == l.country }
            ?: voices.firstOrNull { it.locale.language == l.language }
    }
    @JavascriptInterface fun ready(lang: String): Boolean = pick(lang) != null
    @JavascriptInterface fun say(id: String, json: String) {
        val o = JSONObject(json); val v = pick(o.getString("lang")) ?: return said(id)
        tts.voice = v
        tts.setSpeechRate(o.optDouble("rate", 1.0).toFloat())
        tts.setPitch(o.optDouble("pitch", 1.0).toFloat())
        tts.speak(o.getString("text"), TextToSpeech.QUEUE_FLUSH, null, id)
    }
    @JavascriptInterface fun stop() { tts.stop() }
    fun close() = tts.shutdown()
    private fun said(id: String) { act.runOnUiThread { web.evaluateJavascript("OffPodiumSaid(${JSONObject.quote(id)})", null) } }
}
