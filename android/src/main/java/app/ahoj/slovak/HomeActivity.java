package app.ahoj.slovak;

import android.Manifest;
import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.location.Location;
import android.location.LocationManager;
import android.net.ConnectivityManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONException;

/** Shows the web app from the APK's own files, and lends it the phone's voice, microphone and files (see phone.js). */
public class HomeActivity extends Activity {
  /** Never on the internet. Progress is stored under this address, so it must not change. */
  private static final String HOME = "https://ahoj.invalid/";
  private static final int SAVE = 1, PICK = 2, MICROPHONE = 3, NOTIFY = 4, PLACE = 5;
  private static final Locale SLOVAK = new Locale("sk", "SK");
  private static final Map<String, String> TYPES = Map.of("html", "text/html", "js", "text/javascript", "css", "text/css",
      "svg", "image/svg+xml", "png", "image/png", "woff2", "font/woff2", "json", "application/json");

  /** Whether the learner is in the app. */
  static boolean open;

  private WebView web;
  private ValueCallback<Uri[]> picking;
  private String saving;

  @Override
  protected void onCreate(Bundle state) {
    super.onCreate(state);
    FrameLayout frame = new FrameLayout(this);
    frame.setBackgroundColor(getColor(R.color.cream));
    // Newer Androids draw apps under the system bars and the keyboard, so keep clear of them.
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      frame.setOnApplyWindowInsetsListener((view, insets) -> {
        Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
        view.setPadding(i.left, i.top, i.right, i.bottom);
        return WindowInsets.CONSUMED;
      });
    }
    web = new WebView(this);
    web.setBackgroundColor(getColor(R.color.cream)); // until the page appears
    frame.addView(web);
    setContentView(frame);

    WebSettings settings = web.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    settings.setMediaPlaybackRequiresUserGesture(false);
    settings.setAllowFileAccess(false);
    settings.setAllowContentAccess(false);
    settings.setTextZoom(100);
    WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
    web.setWebViewClient(new Client());
    web.setWebChromeClient(new Files());
    web.addJavascriptInterface(new Phone(), "AhojPhone");
    findVoice(null, new ArrayList<>());
    web.loadUrl(HOME);
  }

  @Override
  protected void onPause() {
    super.onPause();
    if (tts != null) tts.stop();
    if (recogniser != null) {
      stopRecogniser();
      tell("heard(null, 'aborted')");
    }
    web.onPause();
  }

  @Override
  protected void onResume() {
    super.onResume();
    web.onResume();
    if (voice.equals("no")) findVoice(null, new ArrayList<>()); // the learner may have installed one
  }

  @Override
  protected void onStart() {
    super.onStart();
    open = true;
    Reminders.opened(this);
  }

  @Override
  protected void onStop() {
    super.onStop();
    // Android's own windows (choosing a file, a permission) also cover the app, but the learner is still busy in it.
    if (picking != null || saving != null) return;
    open = false;
    web.postDelayed(() -> { if (!open) Reminders.look(getApplicationContext()); }, 1500);
  }

  @Override
  protected void onDestroy() {
    if (tts != null) tts.shutdown();
    stopRecogniser();
    web.destroy();
    super.onDestroy();
  }

  @SuppressWarnings("deprecation") // the only back button call that every supported Android has
  @Override
  public void onBackPressed() {
    web.evaluateJavascript("window.ahojPhone?.back() ?? false", handled -> {
      if (!"true".equals(handled)) moveTaskToBack(true);
    });
  }

  private void show(Intent settings) {
    try {
      startActivity(settings);
    } catch (ActivityNotFoundException e) {
      // This phone has no such page.
    }
  }

  /** Runs one function of window.ahojPhone. */
  private void tell(String call) {
    runOnUiThread(() -> web.evaluateJavascript("window.ahojPhone?." + call, null));
  }

  // The app's own files

  private class Client extends WebViewClient {
    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
      String url = request.getUrl().toString();
      String path = request.getUrl().getPath();
      if (!url.startsWith(HOME) || path == null) return answer(404, "text/plain", new ByteArrayInputStream(new byte[0]));
      String name = path.equals("/") ? "index.html" : path.substring(1);
      String type = TYPES.getOrDefault(name.substring(name.lastIndexOf('.') + 1), "application/octet-stream");
      try {
        InputStream file = getAssets().open("www/" + name);
        if (name.equals("index.html")) {
          String page = new String(readAll(file), StandardCharsets.UTF_8).replaceFirst("<script", "<script src=\"/phone.js\"></script><script");
          file = new ByteArrayInputStream(page.getBytes(StandardCharsets.UTF_8));
        }
        return answer(200, type, file);
      } catch (IOException e) {
        return answer(404, "text/plain", new ByteArrayInputStream(new byte[0]));
      }
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
      if (request.getUrl().toString().startsWith(HOME)) return false;
      try {
        startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
      } catch (ActivityNotFoundException e) {
        // No browser: stay here.
      }
      return true;
    }

    @Override
    public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
      recreate(); // the phone ran out of memory; progress is saved
      return true;
    }
  }

  private static WebResourceResponse answer(int status, String type, InputStream body) {
    boolean text = !type.startsWith("font") && !type.equals("image/png");
    return new WebResourceResponse(type, text ? "utf-8" : null, status, status == 200 ? "OK" : "Not Found", Map.of("Cache-Control", "no-cache"), body);
  }

  private static byte[] readAll(InputStream in) throws IOException {
    try (in; var out = new java.io.ByteArrayOutputStream()) {
      byte[] part = new byte[8192];
      for (int n; (n = in.read(part)) > 0; ) out.write(part, 0, n);
      return out.toByteArray();
    }
  }

  // Voice

  private TextToSpeech tts;
  private volatile String voice = "wait"; // "wait", "yes" or "no", as phone.js expects

  /** Tries the phone's chosen voice app first, then the others, until one speaks Slovak. */
  private void findVoice(String engine, List<String> tried) {
    TextToSpeech[] made = new TextToSpeech[1];
    made[0] = new TextToSpeech(this, status -> web.post(() -> {
      TextToSpeech t = made[0];
      if (isDestroyed()) {
        t.shutdown();
        return;
      }
      if (status == TextToSpeech.SUCCESS && t.isLanguageAvailable(SLOVAK) >= TextToSpeech.LANG_AVAILABLE) {
        t.setLanguage(SLOVAK);
        t.setOnUtteranceProgressListener(new Said());
        if (tts != null) tts.shutdown();
        tts = t;
        voice = "yes";
        return;
      }
      tried.add(engine == null && status == TextToSpeech.SUCCESS ? t.getDefaultEngine() : engine);
      List<TextToSpeech.EngineInfo> engines = status == TextToSpeech.SUCCESS ? t.getEngines() : List.of();
      t.shutdown();
      for (TextToSpeech.EngineInfo next : engines) {
        if (!tried.contains(next.name)) {
          findVoice(next.name, tried);
          return;
        }
      }
      voice = "no";
    }), engine);
  }

  private class Said extends UtteranceProgressListener {
    @Override public void onStart(String id) {}
    @Override public void onDone(String id) { tell("said(" + id + ", true)"); }
    @Override public void onError(String id) { tell("said(" + id + ", false)"); }
    @Override public void onStop(String id, boolean interrupted) { onError(id); }
  }

  // Speech recognition

  private SpeechRecognizer recogniser;

  private void startRecogniser() {
    stopRecogniser();
    recogniser = SpeechRecognizer.createSpeechRecognizer(this);
    recogniser.setRecognitionListener(new Heard());
    recogniser.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
        .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "sk-SK")
        .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5));
  }

  private void stopRecogniser() {
    if (recogniser == null) return;
    recogniser.destroy();
    recogniser = null;
  }

  private class Heard implements RecognitionListener {
    @Override
    public void onResults(Bundle results) {
      List<String> guesses = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
      tell("heard(" + new JSONArray(guesses == null ? List.of() : guesses) + ")");
    }

    @Override
    public void onError(int error) {
      boolean silence = error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT;
      tell("heard(null, '" + (silence ? "no-speech" : "service-not-allowed") + "')");
    }

    @Override public void onReadyForSpeech(Bundle params) {}
    @Override public void onBeginningOfSpeech() {}
    @Override public void onRmsChanged(float rms) {}
    @Override public void onBufferReceived(byte[] buffer) {}
    @Override public void onEndOfSpeech() {}
    @Override public void onPartialResults(Bundle results) {}
    @Override public void onEvent(int type, Bundle params) {}
  }

  @Override
  public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
    boolean yes = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
    if (code == NOTIFY) tell("answered(" + yes + ")");
    if (code == PLACE) findPlace(yes);
    if (code != MICROPHONE) return;
    if (yes) startRecogniser();
    else tell("heard(null, 'not-allowed')");
  }

  // The nearest town, only when the learner asked for it. The coordinates stay in the app.

  private void findPlace(boolean allowed) {
    Location best = null;
    if (allowed) {
      LocationManager places = getSystemService(LocationManager.class);
      try {
        for (String provider : places.getProviders(true)) {
          Location l = places.getLastKnownLocation(provider);
          if (l != null && (best == null || l.getTime() > best.getTime())) best = l;
        }
      } catch (SecurityException e) {
        // Taken back meanwhile.
      }
    }
    tell(best == null ? "located(null)" : "located([" + best.getLatitude() + "," + best.getLongitude() + "])");
  }

  // Files

  private class Files extends WebChromeClient {
    @Override
    public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> done, FileChooserParams params) {
      if (picking != null) picking.onReceiveValue(null);
      picking = done;
      // Any type: many file apps do not know that a backup is JSON. The web app checks what is inside.
      Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
      if (!open(pick, PICK)) {
        picking = null;
        return false;
      }
      return true;
    }
  }

  @SuppressWarnings("deprecation") // the replacement needs an extra library
  private boolean open(Intent intent, int code) {
    try {
      startActivityForResult(intent, code);
      return true;
    } catch (ActivityNotFoundException e) {
      return false;
    }
  }

  @Override
  protected void onActivityResult(int code, int result, Intent data) {
    Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
    if (code == PICK && picking != null) {
      picking.onReceiveValue(uri == null ? null : new Uri[] {uri});
      picking = null;
    }
    if (code == SAVE) {
      boolean ok = false;
      if (uri != null && saving != null) {
        try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
          out.write(saving.getBytes(StandardCharsets.UTF_8));
          ok = true;
        } catch (IOException | RuntimeException e) {
          android.widget.Toast.makeText(this, "The backup could not be saved.", android.widget.Toast.LENGTH_LONG).show();
        }
      }
      saving = null;
      tell("saved(" + ok + ")");
    }
  }

  /** What phone.js can call. These run outside the main thread. */
  private class Phone {
    @JavascriptInterface
    public String voice() { return voice; }

    @JavascriptInterface
    public void speak(int id, String text, float rate) {
      runOnUiThread(() -> {
        if (tts == null) {
          tell("said(" + id + ", false)");
          return;
        }
        tts.setSpeechRate(rate);
        if (tts.speak(text, TextToSpeech.QUEUE_ADD, null, String.valueOf(id)) != TextToSpeech.SUCCESS) tell("said(" + id + ", false)");
      });
    }

    @JavascriptInterface
    public void hush() {
      runOnUiThread(() -> { if (tts != null) tts.stop(); });
    }

    @JavascriptInterface
    public boolean canListen() { return SpeechRecognizer.isRecognitionAvailable(HomeActivity.this); }

    @JavascriptInterface
    public void listen() {
      runOnUiThread(() -> {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) startRecogniser();
        else requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, MICROPHONE);
      });
    }

    @JavascriptInterface
    public void stopListening() { runOnUiThread(HomeActivity.this::stopRecogniser); }

    @JavascriptInterface
    public boolean online() {
      return getSystemService(ConnectivityManager.class).getActiveNetwork() != null;
    }

    // Reminders, see src/reminders/device.ts

    @JavascriptInterface
    public void setPlan(String plan) { runOnUiThread(() -> Reminders.setPlan(getApplicationContext(), plan)); }

    @JavascriptInterface
    public String takeSent() { return Reminders.takeSent(HomeActivity.this); }

    @JavascriptInterface
    public boolean mayNotify() { return Reminders.allowed(HomeActivity.this); }

    @JavascriptInterface
    public void askNotify() {
      runOnUiThread(() -> {
        if (Build.VERSION.SDK_INT >= 33 && !mayNotify()) requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, NOTIFY);
        else tell("answered(" + mayNotify() + ")");
      });
    }

    @JavascriptInterface
    public void notifySettings() {
      runOnUiThread(() -> {
        Reminders.addChannels(getSystemService(android.app.NotificationManager.class));
        show(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName()));
      });
    }

    @JavascriptInterface
    public boolean onTime() { return Reminders.exact(HomeActivity.this); }

    @JavascriptInterface
    public void askOnTime() {
      if (Build.VERSION.SDK_INT >= 31) runOnUiThread(() -> show(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName()))));
    }

    @JavascriptInterface
    public void askPlace() {
      runOnUiThread(() -> {
        if (checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED) findPlace(true);
        else requestPermissions(new String[] {Manifest.permission.ACCESS_COARSE_LOCATION}, PLACE);
      });
    }

    /** Asks the home screen to place the widget. False when it can't. */
    @JavascriptInterface
    public boolean addWidget() {
      AppWidgetManager widgets = getSystemService(AppWidgetManager.class);
      return widgets != null && widgets.isRequestPinAppWidgetSupported()
          && widgets.requestPinAppWidget(new ComponentName(HomeActivity.this, StreakWidget.class), null, null);
    }

    @JavascriptInterface
    public void test(String list) {
      runOnUiThread(() -> {
        try {
          Reminders.test(getApplicationContext(), list);
        } catch (JSONException e) {
          throw new IllegalArgumentException(e);
        }
      });
    }

    @JavascriptInterface
    public void testLook(String look) { runOnUiThread(() -> Reminders.testLook(getApplicationContext(), look)); }

    @JavascriptInterface
    public void save(String name, String text) {
      runOnUiThread(() -> {
        saving = text;
        Intent create = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/json").putExtra(Intent.EXTRA_TITLE, name);
        if (!open(create, SAVE)) tell("saved(false)");
      });
    }
  }
}
