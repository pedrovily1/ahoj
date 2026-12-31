package app.ahoj.slovak;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import org.json.JSONObject;

/** The stork and the streak on the home screen. */
public class StreakWidget extends AppWidgetProvider {
  @Override
  public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
    Reminders.look(context);
  }

  /** `look` is one Look of src/reminders/plan.ts. */
  static void draw(Context context, JSONObject look) {
    AppWidgetManager manager = context.getSystemService(AppWidgetManager.class);
    if (manager == null) return;
    String mood = look.optString("mood", "happy");
    int streak = look.optInt("streak");
    RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget);
    views.setImageViewResource(R.id.stork, Reminders.drawable(context, mood));
    views.setImageViewResource(R.id.scene, scene(context, mood));
    views.setInt(R.id.fade, "setColorFilter", Reminders.backdrop(context, mood));
    views.setTextViewText(R.id.streak, streak == 0 ? "Ahoj!" : streak == 1 ? "1 day" : streak + " days");
    views.setTextViewText(R.id.text, look.optString("text", "Open me to begin."));
    int ink = mood.equals("silent") ? 0xffffffff : 0xff23364a;
    views.setTextColor(R.id.streak, ink);
    views.setTextColor(R.id.text, ink);
    views.setOnClickPendingIntent(R.id.widget, PendingIntent.getActivity(context, 0, new Intent(context, HomeActivity.class), PendingIntent.FLAG_IMMUTABLE));
    manager.updateAppWidget(new ComponentName(context, StreakWidget.class), views);
  }

  /** The landmark behind the stork; art/moods.mjs draws one for every mood the widget shows. */
  private static int scene(Context context, String mood) {
    int id = context.getResources().getIdentifier("scene_" + mood, "drawable", context.getPackageName());
    return id == 0 ? R.drawable.scene_happy : id;
  }
}
