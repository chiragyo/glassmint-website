---
{"order":23,"cluster":"fixes","title":"Clock widget not updating on Android: how to fix it","seo":"Clock Widget Not Updating on Android: Fixes","crumb":"Clock not updating","keyword":"clock widget not updating android","tags":"wrong time stuck frozen stopped battery samsung xiaomi",
"description":"Your home screen clock is stuck or minutes behind. Why it happens and the fixes in the order most likely to work, for Samsung, Xiaomi, OnePlus and Pixel.",
"date":"2026-12-27","updated":"2026-12-27","wall":"moss","pic":"time_pill","related":["alarms-and-reminders-permission-android","widgets-not-showing-android","clock-widget-with-seconds-android"],
"pitch":"If you turn off Alarms & reminders, Glassmint's clocks switch to digits your launcher runs itself, so they keep time without any background work.",
"answer":"A clock widget freezes when Android stops its app from working in the background. Open the app once to correct the time. Then allow Alarms & reminders for it, set its battery use to Unrestricted, and add it to your phone's never sleeping or autostart list. If it still stops, remove the widget and add it again, or use a clock the launcher runs itself.",
"faq":[["Why is my clock widget 15 minutes behind?","The app is only being allowed to run every 15 minutes or so. That points to a missing Alarms & reminders permission or a battery limit."],["Why does the status bar show the right time but the widget does not?","The status bar belongs to the system. The widget is redrawn by an app, and that app has been paused."],["Will changing these settings drain my battery?","One small redraw each minute while you use the phone costs very little. If an app uses a lot of battery after this, Android's battery page will show it."]]}
---
A clock that shows the wrong time is worse than no clock. The good news is that the widget is rarely broken. In almost every case the phone has put the app behind it to sleep.

## Why it happens

There are two kinds of clock widget.

- **The launcher runs it.** The app places Android's own clock element and the home screen keeps it moving. It practically never stops, but it can use only system fonts.
- **The app redraws it.** The app paints the digits as a picture each minute. This allows any design, and it depends on the app being allowed to work on time.

If your clock has fancy digits and freezes, it is the second kind.

## Fix it, in this order

1. **Open the clock's app.** That corrects the time at once and tells you the app works.
2. **Allow Alarms & reminders.** Android Settings, Apps, Special app access, Alarms & reminders, then turn it on for the app. Since Android 14 this is [off by default for most new apps](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms). Here is [what that permission does](/blog/alarms-and-reminders-permission-android/).
3. **Lift the battery limit.** Settings, Apps, the app, Battery, then Unrestricted.
4. **Do the extra step for your brand.** See the table below.
5. **Remove the widget and add it again.** This helps after a phone update or restore.
6. **Restart the phone.**

Wait a few minutes after each step, so you know which one worked.

## Extra steps by brand

| Phone | Setting |
|---|---|
| Samsung | Settings, Battery, Background usage limits, then add the app to Never sleeping apps |
| Xiaomi, Redmi, POCO | Settings, Apps, the app: turn on Autostart and set Battery saver to No restrictions |
| OnePlus, OPPO, realme, vivo | Settings, Battery, App battery management: allow background activity |
| Google Pixel | Step 3 is enough. There is no extra list |

Names move around between versions. If you cannot find one, use the search field in Settings.

## If it only stops at night

Many phones save power overnight, and a clock may show the time you went to bed. It should correct itself within a minute of unlocking. If it does not, step 2 is the usual cause. Also look for a power saving mode that starts on a schedule.

## If it is wrong by whole hours

That is a time zone problem, not a frozen widget. Check Settings, System, Date and time, and turn on Set time zone automatically. For a world clock, make sure the right city is selected. Daylight saving changes on different dates in different countries, so the gap can shift for a few weeks each spring and autumn.

## If nothing works

Some phones are strict whatever you change. Use a clock the launcher runs itself. You can recognise one: force close its app, wait two minutes, and look at the widget. If the time has moved on, it will keep going.

[[widgets: clock_seconds clock_secpill clock_hms | Clocks with live seconds are always run by the launcher, so they are a safe choice on strict phones.]]
