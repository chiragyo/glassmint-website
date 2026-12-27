---
{"order":16,"cluster":"everyday","title":"Music widgets for Android that work with any player","seo":"Music Widget for Android: Any Player","crumb":"Music widgets","keyword":"music widget android","tags":"now playing spotify youtube music controls album art",
"description":"How one widget can control Spotify, YouTube Music and podcasts, why it asks for notification access, and what to do when the buttons stop working.",
"date":"2026-12-27","updated":"2026-12-27","wall":"plum","pic":"media_nowplaying","related":["control-center-widget-android","alarms-and-reminders-permission-android","flashlight-widget-android"],
"pitch":"Glassmint shows the title, artist and artwork of whatever is playing, with play and skip buttons, as a wide pane, a slim bar or a spinning-record tile.",
"answer":"A general music widget controls whichever app is playing, because Android shares what is playing with apps you allow. That is why it asks for notification access. Allow it only for an app you trust, since the same access can reveal your notifications. If you use one player, its own widget needs no such permission.",
"faq":[["Why does a music widget need notification access?","Android gives information about the current track only to apps with this access. There is no smaller permission for it."],["Does it work with Spotify and YouTube Music?","It works with any app that uses Android's standard media controls, which includes the well-known music and podcast apps. If you see controls in your notification shade, a widget can usually use them."],["Why is my music widget empty?","Nothing is playing, or access is off. Start a song, then check Android Settings for Notification access."]]}
---
You already have playback controls in the notification shade. A home screen widget is worth adding for two reasons: it is one swipe closer, and album artwork is among the nicest things you can put on a home screen.

## Two kinds of music widget

| | The player's own widget | A general widget |
|---|---|---|
| Works with | That one app | Whatever is playing |
| Permission | None | Notification access |
| Extras | Playlists, likes, recent albums | Usually play, pause and skip |
| Looks | Matches the player | Matches your home screen |

If you only use Spotify, start with Spotify's widget. If you move between music, podcasts and audiobooks, a general one saves you from having three.

## What notification access means

This is the part most guides skip. Notification access lets an app see all your notifications, including messages and codes. Android offers no narrower choice for reading the current track.

So ask three questions before allowing it:

1. **Does the app say what it reads?** It should state clearly that it uses only the media information.
2. **Does it have a business reason to be careful?** An app with a privacy policy and a real developer has something to lose.
3. **Would you notice if it were gone?** If you rarely use the widget, remove the access.

To check or revoke it, open Android Settings and search for “notification access”. The exact menu varies by phone. Glassmint asks only when you add a music widget. It reads the title, artist and artwork, and keeps no history.

[[widgets: media_nowplaying media_vinyl media_mini media_track | Wide with artwork, a record, a slim bar and a small pill.]]

## Choosing a size

- **4×2** if artwork matters. The cover needs a square of real space.
- **4×1** if you want buttons above the dock and nothing more.
- **2×2** on a page with other small tiles.
- **1×1** for a single play and pause button. Handy at the edge of the screen, near your thumb.

## When it stops working

- **The buttons do nothing.** The player was closed by the phone. Open it once, then try again.
- **It shows the wrong app.** A browser video or game may have taken over the media session. Pause that first.
- **It stays empty after an update.** Turn notification access off and on again. This is the most reliable fix.
- **It freezes after a while.** Allow the widget app to run in the background, as described in [widgets that stop updating](/blog/clock-widget-not-updating-android/).

## Do you need it at all?

If you mostly use earbuds with controls, probably not. If your phone sits on a desk while you work, a large now-playing widget is one of the most useful things you can add.
