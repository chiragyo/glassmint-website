# Glassmint website: audit, research and SEO strategy

Written 27 December 2026. App: `app.glassmint.liquid.glass.widgets`, version 3.3.1, not yet on Google Play (the listing address returns 404).

## 1. Audit

- **Website:** the folder was empty, so there was nothing to preserve. The stack follows the Hudix site: a Node build with no dependencies, one config file, GitHub Pages.
- **Listing draft** (`store-assets/v1-0-0`): checked against the app's code. 150 designs (96 free, 54 Pro), 12 glass styles (4 free), 8 Sets (4 free) and 18 wallpapers (8 free) are all correct.
- **Not said on the site, because the app does not do it:** lock screen widgets (every widget is registered for the home screen only), switching Wi-Fi or Bluetooth directly (the buttons open Android's own panels), step counting, live blur of any wallpaper.
- **Not said because it does not exist yet:** ratings, reviews, download numbers, prices.
- **PRODUCT_VISION.md is out of date** (it says "no ads" and "no exact alarms"). The site follows the code and the privacy draft instead.

## 2. Competitors (Google Play, US, read 27 December 2026)

| App | Rating shown | Installs | Lead message | Own web content |
|---|---|---|---|---|
| Glassify: Widgets & Themes | 4.6 (17.7K) | 1M+ | Deep customisation, "goodbye KWGT" | Not checked |
| Glass Widgets (AppsLab) | 4.2 (7.6K) | 100K+ | 400+ widgets, no KWGT | Studio page, no articles, no sitemap |
| Glassy Widgets | 3.7 (1.1K) | 100K+ | Frosted glass collection | None found |
| Liquid Glass Widgets (JNDApp) | 4.4 (381) | 50K+ | 750+ widgets | Site did not respond |
| Liquid Glass Widgets: Blur (AppsLab) | 4.1 (271) | 5K+ | Real blur, 500+ widgets | Same studio page |
| Lucent, Luma | none | 10+, 0+ | Real blur; refracted glass | None found |
| KWGT | 3.9 (51.9K) | 10M+ | Build your own | Strong documentation |

What this means:
- Rivals compete on widget counts and "no KWGT". Few explain how glass works on Android, what permissions they need or what does not work. That is the open position.
- No direct glass rival we could open publishes guides, so informational searches are answered by news sites, forums and phone makers.
- **Lucent** is now a competitor's name. Glassmint's old working name must not appear on the site.

## 3. Your two sites

GlazeKit, on the same GitHub account, already has 25 articles in this niche. Repeating them would make two of your own sites compete and look duplicated. So Glassmint does **not** target GlazeKit's primary keywords (transparent widgets, minimalist home screen, KWGT alternative, battery, photo, notes, world clock, countdown, habit tracker, moon phase and so on). It owns liquid glass, single-purpose clocks, weather without location, controls and permission fixes. Closest neighbours to watch in Search Console: `/blog/clock-widget-not-updating-android/` here and `android-widgets-not-updating` there.

## 4. Keywords

**Method:** Google autocomplete (US English, 27 December 2026) shows that people type a phrase; the results were then read by hand. No paid tool was used, so there are **no search volumes or difficulty scores**. "Difficulty" is a judgement of who ranks today. Check it against Search Console after 6 to 8 weeks.

| Page | Primary keyword | Intent | Difficulty |
|---|---|---|---|
| `/` | liquid glass widgets android | product | medium |
| `/widgets/` | glass widgets list, by type | product | low to medium |

| # | Cluster | Article | Primary keyword | Difficulty |
|---|---|---|---|---|
| 1 | Liquid glass | liquid-glass-widgets-android | how liquid glass widgets work | medium |
| 2 | Liquid glass | liquid-glass-on-android | liquid glass android | high |
| 3 | Liquid glass | liquid-glass-vs-glassmorphism | liquid glass vs glassmorphism | low to medium |
| 4 | Liquid glass | ios-widgets-on-android | ios widgets on android | medium |
| 5 | Liquid glass | best-wallpaper-for-glass-widgets | best wallpaper for glass widgets | low |
| 6 | Clocks | clock-widget-with-seconds-android | clock widget with seconds android | low to medium |
| 7 | Clocks | flip-clock-widget-android | flip clock widget android | medium |
| 8 | Clocks | analog-clock-widget-android | analog clock widget android | medium |
| 9 | Clocks | change-clock-widget-style-android | change clock widget android | medium |
| 10 | Clocks | year-progress-widget-android | year progress widget android | low |
| 11 | Clocks | days-since-widget-android | days since widget android | low |
| 12 | Weather and calendar | weather-widget-without-location | weather widget without location android | low |
| 13 | Weather and calendar | air-quality-widget-android | air quality widget android | low to medium |
| 14 | Weather and calendar | uv-index-widget-android | uv index widget android | low |
| 15 | Weather and calendar | month-calendar-widget-android | month calendar widget android | medium |
| 16 | Everyday tools | music-widget-android | music widget android | medium |
| 17 | Everyday tools | control-center-widget-android | control center widget android | low to medium |
| 18 | Everyday tools | flashlight-widget-android | flashlight widget android | medium |
| 19 | Everyday tools | to-do-list-widget-android | to do list widget android | high |
| 20 | Everyday tools | pomodoro-widget-android | pomodoro widget android | low to medium |
| 21 | Everyday tools | water-tracker-widget-android | water tracker widget android | low |
| 22 | Everyday tools | exchange-rate-widget-android | exchange rate widget android | low to medium |
| 23 | Fixes and permissions | clock-widget-not-updating-android | clock widget not updating android | medium |
| 24 | Fixes and permissions | alarms-and-reminders-permission-android | alarms and reminders permission android | low |
| 25 | Fixes and permissions | widgets-not-showing-android | widgets not showing up android | medium |

## 5. Search and AI answers

- Each article opens with a short direct answer, then steps or a table, then limits, then questions.
- Facts about the app are the same on every page, and platform claims link to Android's documentation or the EPA.
- Google says normal SEO is the basis for its AI features, with no special files or markup needed. `llms.txt` is included as a cheap extra for other tools, not as a ranking factor.
- FAQ markup is included because it describes visible content. Google rarely shows FAQ rich results for sites like this, so expect no visual change.
- Nothing here guarantees rankings or AI mentions.

## 6. After launch

1. Set `play.live` to `true` the day the listing is public, then deploy.
2. Verify the site in Google Search Console and Bing Webmaster Tools and submit `sitemap.xml`.
3. Put the site address in the Play listing, and link the two from the app's About page.
4. Consider a custom domain **before** links build up. Change `siteUrl` and add a `CNAME` file to `dist/` in the build.
5. After 6 to 8 weeks, improve articles ranking 8 to 20 first. Add new topics only where impressions show demand.
6. Add ratings only when Google Play shows real ones.
