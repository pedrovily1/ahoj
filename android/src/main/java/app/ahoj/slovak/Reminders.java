package app.ahoj.slovak;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Shows what src/reminders/plan.ts planned: { pushes, looks }, each with a local time. It decides nothing itself, except
 * that a reminder which comes too late stays silent. Every lesson brings a new plan.
 */
public class Reminders extends BroadcastReceiver {
  private static final String PLAN = "plan", DONE = "done", SENT = "sent", TESTS = "tests", TEST_LOOK = "testLook";
  private static final DateTimeFormatter STAMP = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");
  private static final List<String> ICONS = List.of("normal", "happy", "worried", "frozen", "sad", "asleep");
  private static final int REMINDER = 1, TEST = 100;

  /** Alarms, a restart, an app update and changes to the clock all end up here. */
  @Override
  public void onReceive(Context context, Intent intent) {
    tick(context);
  }

  // What the web app sends

  static void setPlan(Context context, String plan) {
    saved(context).edit().putString(PLAN, plan).putString(DONE, "").apply();
    tick(context);
  }

  /** What was shown since the last time, for the learning. */
  static synchronized String takeSent(Context context) {
    String sent = saved(context).getString(SENT, "[]");
    saved(context).edit().remove(SENT).apply();
    return sent;
  }

  /** Developer mode: [{ in: seconds, title, text, mood, group, look? }]. An empty list calls off what still waits. */
  static void test(Context context, String list) throws JSONException {
    JSONArray tests = new JSONArray(list);
    long now = System.currentTimeMillis();
    for (int i = 0; i < tests.length(); i++) {
      JSONObject test = tests.getJSONObject(i);
      test.put("time", now + test.optInt("in") * 1000L).put("number", (int) (now / 1000 % 100000) + i);
    }
    saved(context).edit().putString(TESTS, tests.toString()).apply();
    if (tests.length() == 0) {
      NotificationManager manager = context.getSystemService(NotificationManager.class);
      for (var shown : manager.getActiveNotifications()) if (shown.getId() >= TEST) manager.cancel(shown.getId());
    }
    tick(context);
  }

  /** Developer mode: shows this look instead of the planned one until it is empty again. */
  static void testLook(Context context, String look) {
    saved(context).edit().putString(TEST_LOOK, look).apply();
    look(context);
  }

  /** The learner is here, so the reminder has done its work. */
  static void opened(Context context) {
    context.getSystemService(NotificationManager.class).cancel(REMINDER);
  }

  // Showing what is due

  private static synchronized void tick(Context context) {
    try {
      showDue(context);
      showTests(context);
    } catch (JSONException e) {
      saved(context).edit().remove(PLAN).remove(TESTS).apply(); // damaged: the next start brings a new plan
    }
    look(context);
    setAlarms(context);
  }

  private static void showDue(Context context) throws JSONException {
    JSONArray pushes = plan(context).optJSONArray("pushes");
    if (pushes == null) return;
    String now = LocalDateTime.now().format(STAMP);
    String done = saved(context).getString(DONE, "");
    JSONObject due = null;
    for (int i = 0; i < pushes.length(); i++) {
      JSONObject push = pushes.getJSONObject(i);
      String at = push.getString("at");
      if (at.compareTo(done) > 0 && at.compareTo(now) <= 0) {
        done = at;
        due = now.compareTo(push.getString("until")) <= 0 ? push : null;
      }
    }
    saved(context).edit().putString(DONE, done).apply();
    if (due == null || !allowed(context)) return;
    show(context, due, REMINDER);
    JSONArray sent = new JSONArray(saved(context).getString(SENT, "[]"));
    sent.put(new JSONObject().put("at", System.currentTimeMillis()).put("id", due.getInt("id"))
        .put("slot", due.getString("slot")).put("could", due.getJSONArray("could")));
    saved(context).edit().putString(SENT, sent.toString()).apply();
  }

  private static void showTests(Context context) throws JSONException {
    JSONArray tests = new JSONArray(saved(context).getString(TESTS, "[]"));
    if (tests.length() == 0) return;
    JSONArray waiting = new JSONArray();
    long now = System.currentTimeMillis();
    for (int i = 0; i < tests.length(); i++) {
      JSONObject test = tests.getJSONObject(i);
      if (test.getLong("time") > now) {
        waiting.put(test);
        continue;
      }
      if (test.has("look")) saved(context).edit().putString(TEST_LOOK, test.getString("look")).apply();
      if (allowed(context) && test.has("text")) show(context, test, TEST + test.getInt("number"));
    }
    saved(context).edit().putString(TESTS, waiting.toString()).apply();
  }

  private static void show(Context context, JSONObject push, int id) throws JSONException {
    NotificationManager manager = context.getSystemService(NotificationManager.class);
    addChannels(manager);
    String text = push.getString("text"), mood = push.getString("mood");
    PendingIntent open = PendingIntent.getActivity(context, 0, new Intent(context, HomeActivity.class), PendingIntent.FLAG_IMMUTABLE);
    manager.notify(id, new Notification.Builder(context, push.getString("group"))
        .setSmallIcon(R.drawable.notify).setColor(0xff079a5c).setLargeIcon(portrait(context, mood))
        .setContentTitle(push.getString("title")).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text))
        .setContentIntent(open).setAutoCancel(true).setGroup(String.valueOf(id)).build());
  }

  /** The kinds of reminders, which Android lists in its own settings. */
  static void addChannels(NotificationManager manager) {
    String[][] channels = {{"practice", "Practice reminders"}, {"streak", "Streak reminders"}, {"rewards", "Chests and quests"}, {"comeback", "After days away"}};
    for (String[] c : channels) manager.createNotificationChannel(new NotificationChannel(c[0], c[1], NotificationManager.IMPORTANCE_DEFAULT));
  }

  static boolean allowed(Context context) {
    return context.getSystemService(NotificationManager.class).areNotificationsEnabled();
  }

  // Alarms

  private static void setAlarms(Context context) {
    JSONObject plan = plan(context);
    String done = saved(context).getString(DONE, "");
    String now = LocalDateTime.now().format(STAMP);
    long push = next(plan.optJSONArray("pushes"), done.compareTo(now) > 0 ? done : now);
    long look = next(plan.optJSONArray("looks"), now);
    AlarmManager alarms = context.getSystemService(AlarmManager.class);
    // Two ways to the same reminder: one is on time while the phone is in use, the other also comes while it sleeps.
    PendingIntent wake = alarm(context, 1), window = alarm(context, 2), quiet = alarm(context, 3), test = alarm(context, 4);
    alarms.cancel(wake);
    alarms.cancel(window);
    alarms.cancel(quiet);
    alarms.cancel(test);
    if (push > 0) {
      if (exact(context)) {
        alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, push, wake);
      } else {
        alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, push, wake);
        alarms.setWindow(AlarmManager.RTC_WAKEUP, push, 10 * 60000, window);
      }
    }
    // The widget and the icon can wait until somebody looks at the phone.
    if (look > 0) alarms.set(AlarmManager.RTC, look, quiet);
    try {
      JSONArray tests = new JSONArray(saved(context).getString(TESTS, "[]"));
      if (tests.length() > 0) {
        long time = tests.getJSONObject(0).getLong("time");
        alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, time, test);
        Context app = context.getApplicationContext();
        // Alarms may be minutes late; this is on time as long as the app still runs.
        new Handler(Looper.getMainLooper()).postDelayed(() -> tick(app), Math.max(0, time - System.currentTimeMillis()) + 50);
      }
    } catch (JSONException e) {
      saved(context).edit().remove(TESTS).apply();
    }
  }

  private static PendingIntent alarm(Context context, int code) {
    return PendingIntent.getBroadcast(context, code, new Intent(context, Reminders.class), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
  }

  static boolean exact(Context context) {
    return Build.VERSION.SDK_INT < 31 || context.getSystemService(AlarmManager.class).canScheduleExactAlarms();
  }

  /** When the first item after `after` comes, or 0. */
  private static long next(JSONArray items, String after) {
    for (int i = 0; items != null && i < items.length(); i++) {
      String at = items.optJSONObject(i).optString("at");
      if (at.compareTo(after) > 0) return LocalDateTime.parse(at, STAMP).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
    }
    return 0;
  }

  // Widget and app icon

  /** Brings the widget and the icon up to date. */
  static void look(Context context) {
    JSONObject look = lookNow(context);
    if (look == null) look = new JSONObject();
    StreakWidget.draw(context, look);
    // Changing the icon can disturb an open app, so it waits until the learner has left.
    if (!HomeActivity.open) setIcon(context, look.optString("icon", "normal"));
  }

  private static JSONObject lookNow(Context context) {
    try {
      String test = saved(context).getString(TEST_LOOK, "");
      if (!test.isEmpty()) return new JSONObject(test);
    } catch (JSONException e) {
      saved(context).edit().remove(TEST_LOOK).apply();
    }
    JSONArray looks = plan(context).optJSONArray("looks");
    String now = LocalDateTime.now().format(STAMP);
    JSONObject current = null;
    for (int i = 0; looks != null && i < looks.length(); i++) {
      JSONObject look = looks.optJSONObject(i);
      if (current == null || look.optString("at").compareTo(now) <= 0) current = look;
    }
    return current;
  }

  private static void setIcon(Context context, String icon) {
    if (!ICONS.contains(icon)) icon = "normal";
    PackageManager packages = context.getPackageManager();
    if (isOn(packages, context, icon)) return;
    // The new one first, so that the app never lacks an icon.
    turn(packages, context, icon, true);
    for (String other : ICONS) if (!other.equals(icon) && isOn(packages, context, other)) turn(packages, context, other, false);
  }

  /** The normal icon keeps the name that home screens know from version 0.7.0. */
  private static ComponentName alias(Context context, String icon) {
    return new ComponentName(context, "app.ahoj.slovak." + (icon.equals("normal") ? "MainActivity" : "Icon_" + icon));
  }

  private static boolean isOn(PackageManager packages, Context context, String icon) {
    int state = packages.getComponentEnabledSetting(alias(context, icon));
    return state == PackageManager.COMPONENT_ENABLED_STATE_ENABLED
        || state == PackageManager.COMPONENT_ENABLED_STATE_DEFAULT && icon.equals("normal");
  }

  private static void turn(PackageManager packages, Context context, String icon, boolean on) {
    packages.setComponentEnabledSetting(alias(context, icon),
        on ? PackageManager.COMPONENT_ENABLED_STATE_ENABLED : PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
  }

  // Drawings

  static int drawable(Context context, String mood) {
    int id = context.getResources().getIdentifier("mood_" + mood.replace('-', '_'), "drawable", context.getPackageName());
    return id == 0 ? R.drawable.mood_happy : id;
  }

  static int backdrop(Context context, String mood) {
    int id = context.getResources().getIdentifier("mood_" + mood.replace('-', '_'), "color", context.getPackageName());
    return context.getColor(id == 0 ? R.color.mood_happy : id);
  }

  private static Bitmap portrait(Context context, String mood) {
    int size = (int) (64 * context.getResources().getDisplayMetrics().density);
    Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
    Canvas canvas = new Canvas(bitmap);
    canvas.drawColor(backdrop(context, mood));
    Drawable stork = context.getDrawable(drawable(context, mood));
    int edge = size / 16;
    stork.setBounds(edge, edge, size - edge, size - edge);
    stork.draw(canvas);
    return bitmap;
  }

  // Saved

  private static SharedPreferences saved(Context context) {
    return context.getSharedPreferences("reminders", Context.MODE_PRIVATE);
  }

  private static JSONObject plan(Context context) {
    try {
      return new JSONObject(saved(context).getString(PLAN, "{}"));
    } catch (JSONException e) {
      return new JSONObject();
    }
  }
}
