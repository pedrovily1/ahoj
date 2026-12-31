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
    views.setInt(R.id.back, "setColorFilter", Reminders.backdrop(context, mood));
    views.setTextViewText(R.id.streak, streak == 1 ? "1 day" : streak + " days");
    views.setViewVisibility(R.id.streak, streak > 0 ? android.view.View.VISIBLE : android.view.View.GONE);
    views.setTextViewText(R.id.text, look.optString("text", "Ahoj!"));
    int ink = mood.equals("silent") ? 0xffffffff : 0xff23364a;
    views.setTextColor(R.id.streak, ink);
    views.setTextColor(R.id.text, ink);
    views.setOnClickPendingIntent(R.id.widget, PendingIntent.getActivity(context, 0, new Intent(context, HomeActivity.class), PendingIntent.FLAG_IMMUTABLE));
    manager.updateAppWidget(new ComponentName(context, StreakWidget.class), views);
  }
}
