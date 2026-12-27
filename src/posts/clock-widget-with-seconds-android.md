---
{"order":6,"cluster":"clocks","title":"Clock widgets with seconds on Android","seo":"Clock Widget With Seconds for Android","crumb":"Clocks with seconds","keyword":"clock widget with seconds android","tags":"digital live time precise",
"description":"Why most clock widgets leave seconds out, how the ones that show them stay accurate, and what a ticking clock does to your battery.",
"date":"2026-12-27","updated":"2026-12-27","wall":"iris_dusk","pic":"clock_hms","related":["clock-widget-not-updating-android","flip-clock-widget-android","change-clock-widget-style-android"],
"pitch":"Glassmint has three clocks built around seconds: a wide one, a slim pill and a stacked square. Your launcher runs the time, so they tick even when Glassmint is closed.",
"answer":"Yes, Android can show live seconds in a widget. The accurate ones use Android's own text clock, which the launcher updates each second. Widgets that redraw a picture every second are less reliable, because Android limits how often apps may work in the background. Look for a clock that keeps ticking after you close its app.",
"faq":[["Can I add seconds to the Google clock widget?","Google's Clock app has a setting to show seconds in the app. Its home screen widgets have offered seconds in some versions only, so check the widget's own settings on your phone."],["Is the seconds display exact?","It follows your phone's clock, which is set over the network. It is normally within a fraction of a second, fine for daily use but not a reference clock."],["Do seconds drain the battery?","Very little. The clock only changes while the home screen is visible. When the screen is off or an app is open, there is nothing to draw."]]}
---
A clock without seconds is fine until you are waiting for tickets to go on sale, timing eggs or catching a train that leaves on the minute. Most widgets skip them, and there is a technical reason.

## Why most widgets leave seconds out

An app cannot simply redraw its widget sixty times a minute. Android's documentation warns that updating a widget is [costly and should be done sparingly](https://developer.android.com/develop/ui/views/appwidgets/advanced), and its built-in timer allows no more than one update every 30 minutes.

There is one exception. Android includes a ready-made element called [TextClock](https://developer.android.com/reference/android/widget/TextClock). The app places it once and the home screen keeps it running. It can show hours, minutes and seconds without the app doing any work.

## The trade-off: accuracy or fancy digits

TextClock has a catch. It can only use fonts the launcher already has, so it cannot show the custom digits you see in many clock apps. That gives you a choice.

| Kind of clock | Seconds | Digits | Can it stop? |
|---|---|---|---|
| Android's text clock | Yes, live | System fonts | Practically never |
| Picture redrawn each minute | No | Any design | If background work is blocked |
| Picture redrawn each second | Yes | Any design | Often |

A clock with seconds should come from the first row. If you want unusual digits, accept a clock without seconds.

[[widgets: clock_seconds clock_secpill clock_hms | Three layouts with live seconds: wide, slim and stacked. All use the phone's own font so the launcher can run them.]]

## How to check a seconds widget

1. Add it and open your phone's clock app to compare.
2. Force the widget's app to close from recent apps.
3. Return to the home screen. The seconds should still move.
4. Lock the phone for ten minutes, then unlock. The time should be right at once, without a jump.

If it fails step 3 or 4, the app is redrawing pictures, and it will stall when the phone saves power.

## Where seconds are worth the space

- **Queues and sales that open on the hour.** A wide clock at the top of the page.
- **Work with shifts or broadcasts.** A slim bar above your apps, out of the way.
- **Photography and cooking.** For anything longer than a minute, a timer is better. See [timers on the home screen](/blog/pomodoro-widget-android/).

For everything else, consider leaving seconds out. Moving digits pull your eyes every time you unlock the phone, and some people find that tiring after a few days.

## 12 or 24 hour time

A good clock widget follows your phone. If yours shows the wrong format, look in Android Settings, System, Date and time first, then in the widget app. In Glassmint, Settings has Phone, 12-hour and 24-hour, and the choice applies to all clocks.
