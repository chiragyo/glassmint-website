---
{"order":12,"cluster":"weather-calendar","title":"Weather widgets that work without your location","seo":"Weather Widget Without Location on Android","crumb":"Without location","keyword":"weather widget without location android","tags":"city manual gps privacy permission",
"description":"You do not have to share your location to get a forecast. How to set a city by hand, what apps really send, and how to stop a widget from asking.",
"date":"2026-12-27","updated":"2026-12-27","wall":"tide","pic":"wx_now","related":["air-quality-widget-android","uv-index-widget-android","alarms-and-reminders-permission-android"],
"pitch":"Glassmint has no location permission at all, so it cannot ask. You search for a city once and every weather widget uses it.",
"answer":"A weather widget only needs a place, and you can type one in. Choose an app that lets you search for a city, set it, and deny location access. In Android Settings, open Apps, choose the weather app, then Permissions, Location, Don't allow. If the widget then stops working, that app requires location and you need another one.",
"faq":[["Is a weather widget less accurate without location?","Not if you stay in the city you set. Forecasts cover areas of a few kilometres, so your exact address makes little difference in most places."],["Can I follow two cities?","If the app lets each widget have its own city, add two widgets. In Glassmint, a widget can use your default city or one of its own."],["Does approximate location solve the problem?","It helps. Since Android 12 you can share only an approximate area. Setting a city by hand shares even less, because it does not follow you."]]}
---
Weather is one of the most common reasons an app asks for your location, often “all the time”. For most people that is far more than a forecast needs. You are in the same city nearly every day of the year.

## What a forecast really needs

A weather service wants two numbers: latitude and longitude. Your phone can supply them continuously, or you can supply them once by choosing a city.

| | Location access | City by hand |
|---|---|---|
| Follows you when you travel | Yes | No, change it yourself |
| Works with GPS off | Sometimes | Yes |
| App learns your movements | It can | No |
| Battery | Small extra cost | None |

If you cross the country every week, location is worth it. Otherwise it is a permission you grant for a problem you do not have.

## How to switch your current app to a fixed city

1. Open the weather app and look for Places, Locations or a plus sign.
2. Add your city and make it the main or home location.
3. Open Android Settings, Apps, then the weather app.
4. Tap Permissions, Location, Don't allow.
5. Touch and hold the widget, open its settings if it has any, and select the city.

Samsung documents this for its own widget: touch and hold it, open Settings and [choose a location you have added](https://www.samsung.com/ae/support/mobile-devices/how-to-set-the-weather-widget-location-on-your-galaxy-phone/). Some widgets go blank without location. That is the app's choice, not an Android rule.

[[widgets: wx_now wx_hourly wx_week wx_strip | Now, the next hours, the week and a single line. All four can run on a city you typed once.]]

## What still leaves your phone

Being honest about this matters. Without location access, the app still sends the city's position to a weather service, and that service sees your internet address, as every website does. The difference is that the request says “the forecast for Leeds” and not “this phone is on this street at 8:40”.

To check what an app shares, read the Data safety section on its Google Play page. Look for precise location, and whether it is shared for advertising.

## When you travel

A fixed city is wrong the moment you land somewhere else. Two habits help:

- **Add a second widget for the trip.** Set it to the destination before you leave and delete it afterwards.
- **Rename nothing.** Make sure the city name is visible on the widget. A forecast without a place name is how people pack for the wrong weather.

## If the forecast looks old

Weather widgets refresh on a schedule, often about once an hour, and phones delay that to save power. Tap the widget to refresh it. If it is regularly hours behind, allow the app to run in the background. The steps for each brand are in [our guide to widgets that stop updating](/blog/clock-widget-not-updating-android/).
