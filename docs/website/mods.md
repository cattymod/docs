---
slug: /mods
hide_table_of_contents: true
---

# Mods

CattyMod Mods allow you to run JavaScript code when CattyMod loads, letting you customize and extend the studio with additional features and functionality.

There are **two types of mods** available:

- [TurboWarp Mods (Addons)](https://studio.cattymod.app/settings#mods-turbowarp)
- [Custom Mods (JS)](https://studio.cattymod.app/settings#mods-custom)

## TurboWarp Mods (Addons)

TurboWarp Mods, also known as Addons, are built-in user scripts that provide additional features and improvements to CattyMod.

They can modify parts of the studio, add new functionality, and improve the overall user experience.

Some examples of features provided by addons include:

- **Cat Blocks:** Adds additional blocks to the editor.
- **Pause Button:** Adds functionality to pause project execution.

You can enable or disable available addons from the [TurboWarp Mods settings](https://studio.cattymod.app/settings#mods-turbowarp).

## Custom Mods (JS)

Custom Mods allow you to write or add your own JavaScript code to CattyMod.

Unlike built-in addons, Custom Mods let you provide your own code, giving you more flexibility over how you customize the studio.

### Adding a Custom Mod

To add a Custom Mod:

1. Open [CattyMod Settings](https://studio.cattymod.app/settings#mods-custom).
2. Click `Add Mod`.
3. Paste or type your JavaScript code into the provided editor.
4. Save or enable your mod, using the available controls.
5. Reload CattyMod if necessary for your changes to take effect.

### Supported Code

Custom Mods support:

- **JavaScript:** You can directly paste or type JavaScript code.
- **Bookmarklets:** You can paste or type bookmarklet code. Bookmarklets are JavaScript snippets designed to run through browser bookmarks.

**Not supported:**

- **Tampermonkey Userscripts:** Userscripts designed to run through Tampermonkey are not supported directly. They may rely on Tampermonkey-specific APIs or functionality that Custom Mods does not provide.

### Finding Custom Mods

You don't have to create every mod yourself! You can find mods made by other users on [CattyMod Explore](https://cattymod.app/explore).

Browse the available mods and find new ways to customize your CattyMod experience.
