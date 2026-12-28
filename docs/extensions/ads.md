---
slug: /extensions/ads
title: Ads
hide_table_of_contents: true
---

# Ads

This extension lets you add mobile-game-style advertisements to your projects! You can show video ads, allow users to skip them after a certain amount of time, and even give users rewards for watching ads.

Ads are loaded from [CattyMod's advertisement list](https://www.youtube.com/playlist?list=PLa9mdOx4sgKuWgT2a0jJIFHWkfRjViS_m) and displayed using YouTube videos.

Check it out at https://cattymod.app/extensions/

## All blocks included are:

## Advertisements

### `show ad type [Wait & Skip v]`

Show an advertisement to the user.

There are two types of advertisements:

- **Wait & Skip:** The user must wait until the skip timer finishes before they can skip the ad.
- **Reward Ad:** The user can skip early, but doing so means they won't receive their reward. They can also watch the full ad or wait for the skip timer to finish to earn the reward.

Advertisements are selected randomly unless you manually select the next ad.

### `close ad`

Immediately close the currently displayed advertisement.

## Skip Timer

### `set skip duration to (Seconds) seconds`

Set how many seconds the user must wait before the normal Skip Ad button appears.

The default duration is **5 seconds**. Setting it to 0 allows the user to skip immediately.

### `(skip duration)`

Returns the currently configured skip duration in seconds.

## Status

### `<is ad open?>`

Check whether an advertisement is currently open.

Returns True if an ad is open, otherwise False.

### `<last reward earned?>`

Check whether the user earned a reward from the most recently shown Reward Ad.

Returns True if the reward was earned, otherwise False.

The reward is earned when the user finishes watching the ad or waits until the skip timer finishes before skipping.

## Ad Selection

### `manually select next ad (Title)`

Choose which advertisement should appear the next time `show ad` runs.

This block only appears after the advertisement list has successfully loaded.

The selected advertisement is used once. After that, advertisements return to random selection.

## Notes

- Ads requires **unsandboxed mode** to work.
- Advertisements are loaded from CattyMod's online ad list.
- If the advertisement list cannot be loaded, ads will not be available.
- Ads use YouTube's embedded video player, so playback may depend on browser settings and YouTube availability.
- The skip duration applies to the next and currently displayed advertisement.
- Reward Ads have a special **Skip without Reward** button that lets users skip early after confirming their choice.
- Closing an ad manually does not earn a reward.
- The `last reward earned?` block is reset to False when a new Reward Ad starts.
- If the user has disabled ads through CattyMod's no-ads setting, advertisements will not appear.
- Users can click **About this ad** to learn more about the advertisements.
