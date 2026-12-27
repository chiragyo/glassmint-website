---
{"order":24,"cluster":"fixes","title":"The Alarms & reminders permission on Android, explained","seo":"Alarms & Reminders Permission on Android","crumb":"Alarms & reminders","keyword":"alarms and reminders permission android","tags":"exact alarm schedule special app access setting",
"description":"What “Alarms & reminders” lets an app do, which apps have a good reason to ask, and how to turn it on or off on Pixel and Samsung phones.",
"date":"2026-12-27","updated":"2026-12-27","wall":"graphite","pic":"phone_alarm","related":["clock-widget-not-updating-android","widgets-not-showing-android","weather-widget-without-location"],
"pitch":"Glassmint asks for this for one reason: to change the clock's digits at the start of each minute. No alarm rings, and you can say no and keep an accurate clock.",
"answer":"Alarms & reminders lets an app do something at an exact time, such as ring, remind you or redraw a clock on the minute. It does not let the app read your alarms or calendar. Turn it on or off in Android Settings, Apps, Special app access, Alarms & reminders. Since Android 14 it is off by default for most newly installed apps.",
"faq":[["Is Alarms & reminders safe to allow?","For apps where timing matters, yes. It gives no access to your data. The possible cost is battery, if an app uses it too often."],["Can an app with this permission see my alarms?","No. It only lets the app set its own timing."],["What happens if I turn it off?","The app's exact alarms are cancelled. Reminders may arrive late and some clock widgets may lag. Your phone's own clock alarms are not affected."]]}
---
The name makes it sound as if an app wants to wake you up. Often it wants something much smaller. This is one of the least understood switches in Android, and it causes a lot of late reminders and frozen widgets.

## What it allows

Android normally groups background work together, so the phone can sleep longer. An app that asks for something at 9:00 may get it at 9:07. For most tasks that is fine.

Some are only useful on time. Alarms & reminders lets an app say “at 9:00 exactly”. Developers know it as [SCHEDULE_EXACT_ALARM](https://developer.android.com/develop/background-work/services/alarms/schedule).

| It does | It does not |
|---|---|
| Run a task at an exact time | Read your alarms |
| Work while the phone is idle, if the app requests it | Read your calendar or messages |
| Stop when you turn it off | Make sound by itself |

## Which apps have a good reason?

- **Reminders, medicine and timer apps.** Being late defeats the purpose.
- **Calendar apps.** For event alerts.
- **Clock widgets with custom digits.** They must change at the start of each minute.
- **Automation apps.** For rules based on time.

A game, shopping app or photo editor has no clear reason. Saying no costs you nothing.

## How to turn it on or off

**Pixel and most phones**

1. Open Settings and tap Apps.
2. Tap Special app access.
3. Tap Alarms & reminders.
4. Choose the app and change the switch.

**Samsung Galaxy**

1. Open Settings and tap Apps.
2. Tap the three dots at the top, then Special access.
3. Tap Alarms & reminders and choose the app.

The quickest way on any phone: open Settings, tap the search field and type “alarms”.

## Why a new app has it off

Android introduced the switch in Android 12. Since [Android 14](https://developer.android.com/about/versions/14/changes/schedule-exact-alarms) most newly installed apps start without it and have to ask. Two situations surprise people:

- **You got a new phone.** After a backup is restored, the permission is off again, even if it was on before.
- **You reinstalled the app.** You start from the beginning.

So if reminders were reliable on your old phone and are not on the new one, look here first.

## Does it use more battery?

It can, if an app sets many exact alarms that wake the phone. A good clock widget uses a kind that does not wake it: if the screen is off, it simply waits. After a day, check Settings, Battery to see whether the app stands out.

[[widgets: phone_alarm phone_alarmpill time_alarm | Showing your next alarm on the home screen does not need this permission. Android shares that time with widgets.]]

## Still late with the permission on?

Then the battery saver is probably stopping the app. Follow the steps for your brand in [clock widget not updating](/blog/clock-widget-not-updating-android/). They work for reminders too.
