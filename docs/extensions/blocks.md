---
slug: /extensions/blocks
hide_table_of_contents: true
---

# CattyMod Blocks

CattyMod Blocks is an extension that allows you to use features that aren't too big to be a complete extension, but fit all together into one.

## `<is compiled?>`, `<is TurboWarp>?` and `<is CattyMod?>` {#is-compiled}

![is compiled?](./assets/is-compiled.svg)

See https://scratch.mit.edu/projects/414716080/ for the first two, however, for `<is CattyMod?>`, you can look at https://scratch.mit.edu/projects/1351250158/.

These blocks are "compatible" with Scratch because they're actually just modified argument reporters.

:::warning
Every block beyond this warning is **incompatible** with Scratch. Projects that use them **cannot** be uploaded to the Scratch website. If you don't use any of these blocks, then there should be no issue with making your project in CattyMod and uploading it to Scratch.
:::

## `(last key pressed)` {#last-key-pressed}

![last key pressed](./assets/last-key-pressed.svg)

It tells you the last key that was pressed. It's intended to be used something like this:

![when any key pressed, do something with last key pressed](./assets/how-to-use-last-key-pressed.svg)

## `(mouse button down?)` {#mouse-button-down}

![primary mouse button down?](./assets/mouse-button-down.svg)

It's like "mouse down?" but lets you check each individual button. Keep in mind that due to how Scratch interprets mouse input, it's possible for a block like "is primary mouse button down?" to report true while the standard "mouse down?" reports false.

* (0) primary is usually left click
* (1) middle is usually scroll wheel
* (2) secondary is usually right click (running this block once will disable right click on the stage)

:::warning
Every block beyond this warning are **incompatible** with other Scratch mods and Scratch itself. These blocks can only be used on CattyMod.
:::

## `(Get Accent Theme)` {#color-theme}

This tells you what color you have set as the accent on CattyMod. Fetches using the `tw:theme` localstorage value.

## `(Get GUI Theme)` {#gui-theme}

This tells you what theme (Light/Dark/Midnight) you have set on CattyMod. Fetches using the `tw:theme` localstorage value.

## `(Get Go Icon)` {#go-icon}

This tells you the current Go Icon you have set in CattyMod. Responds one of the names from the Settings -> Go Icon menu, depending on the option you chose.

## `Switch Layout to [Player v]` {#switch-layout}

This block allows you to switch between the different CattyMod layouts:

* **Player**: Switches to the Player layout (`/`).
* **Editor**: Switches to the Editor layout (`/editor`).
* **Fullscreen**: Enters the Fullscreen layout (`/fullscreen`).

If you're already in the requested layout, nothing happens.

## `(Current Layout)` {#current-layout}

Returns the name of the current CattyMod layout:

* `player`
* `editor`
* `fullscreen`
* `unknown` (if the current URL doesn't match a recognized layout)

## `Load Project from URL (url)` {#load-proj-url}

This block uses `?project_url` to load a Project by URL. All other parameters and hash fragments are removed, however.

## `Save Project as name.format` {#save-proj}

This block saves the current project to the user’s computer. You can customize the Project Name and Format, too.
