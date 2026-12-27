---
{"order":25,"cluster":"fixes","title":"Widgets not showing up on Android: what to check","seo":"Widgets Not Showing Up on Android: Fixes","crumb":"Widgets missing","keyword":"widgets not showing up android","tags":"missing list disappeared cannot add launcher pin xiaomi",
"description":"The app is installed but its widget is missing from the list, will not add or vanished after an update. Find your case and fix it.",
"date":"2026-12-27","updated":"2026-12-27","wall":"lines","pic":"cal_pill","related":["clock-widget-not-updating-android","change-clock-widget-style-android","alarms-and-reminders-permission-android"],
"pitch":"Glassmint can place widgets from inside the app or from your launcher's list. If your launcher refuses the first way, the app remembers your design and shows you the second.",
"answer":"If a widget is missing from the list, open its app once, then look again: many apps register their widgets only after the first start. Make sure the app is on internal storage and not in a work profile or private space. If the widget is listed but will not add, free a large enough space or restart the launcher.",
"faq":[["Why did my widgets disappear after an update?","The launcher or the app was replaced and lost its place. Add the widget again. If all widgets are gone, check that the default home app has not changed."],["Why does nothing happen when I tap Add to home screen?","Some launchers do not accept widgets from apps, and Xiaomi phones need an extra permission. Add it from the home screen's widget list instead."],["Can widgets work from an SD card?","No. Android does not show widgets from apps stored on external storage. Move the app to internal storage."]]}
---
“Not showing” covers several problems with different fixes. Find the one that matches yours.

## The app is not in the widget list

Work through these in order. The first solves most cases.

1. **Open the app once.** A new app is inactive until its first start, and so are its widgets.
2. **Search the widget list.** It is alphabetical and long. Pixel and Samsung have a search field at the top.
3. **Check where it is stored.** Android [does not offer widgets from apps on external storage](https://developer.android.com/guide/topics/data/install-location). In the app's info page, look for Storage and move it to internal.
4. **Look for a second profile.** Apps in a work profile, secure folder or private space may not offer widgets on your main screen.
5. **Restart the phone.** This refreshes the launcher's list.
6. **Make sure the app has widgets at all.** Its store screenshots should show one on a home screen.

## It is in the list but will not add

- **There is no room.** A 4×2 widget needs a free block of that size, not just enough empty cells here and there. Try it on an empty page.
- **The layout is locked.** Samsung and Xiaomi can lock the home screen. Turn off Lock Home screen layout in the home screen settings.
- **You are in a simple mode.** Easy modes limit widgets.

## Add to home screen does nothing

Many apps have a button that asks the launcher to place the widget for you. Android supports this, but each launcher decides whether to accept it.

[[shot: set | A Glassmint Set with a Use this set button | Android asks you to confirm each widget an app places. If no question appears, your launcher does not support it.]]

- **Xiaomi, Redmi and POCO:** open the app's permissions and allow “Display pop-up windows while running in the background”.
- **Other launchers:** touch and hold an empty space, tap Widgets, find the app and drag the widget yourself. This always works.

## The widget is there but blank

A blank or grey box usually means it is waiting for something.

| What you see | Likely reason | Do this |
|---|---|---|
| “Set your city” or similar | It needs a choice from you | Tap it |
| Empty music or calendar widget | A permission is missing | Open the app and allow it |
| “Problem loading widget” | The app was updated or crashed | Remove it and add it again |
| Old content | Background work is blocked | See [clock widget not updating](/blog/clock-widget-not-updating-android/) |

## Everything disappeared at once

When all widgets go missing together, the launcher is the cause. Check Settings, Apps, Default apps, Home app. A new launcher starts with an empty page, while your old layout is normally still there when you switch back.

Clearing the launcher's data is often suggested online. It does fix some problems, and it also erases your whole layout. Take a screenshot of each page first, and keep this for last.

## Lock screen widgets are a separate matter

If a widget works on the home screen but not on the lock screen, that is usually by design. The app has to support the lock screen and so does your phone. Glassmint's widgets, for example, are for the home screen only.
