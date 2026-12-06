---
slug: /cm-button
hide_table_of_contents: true
---

# CattyMod Button

CattyMod has two ways to let you add a CattyMod Button to [Scratch](https://scratch.mit.edu). Click one below! We recommend option 1, but you can do 2.

<details>
    <summary>Project Player Button (Next to Remix)</summary>
    
CattyMod has its own custom userscript for **Tampermonkey** that adds a CattyMod button to Scratch Projects. With just one click, you can launch any Scratch project in CattyMod!

## Installation

### Step 1: Install the required extensions

First, make sure you have both of these browser extensions installed:

- [Scratch Addons](https://scratchaddons.com)
- [Tampermonkey](https://www.tampermonkey.net/)

You'll need both extensions for the CattyMod Button to work.

### Step 2: Enable the TurboWarp Button

1. Open the Scratch Addons settings.
2. Find the **TurboWarp Button** addon.
3. Make sure it's enabled.

**Why TurboWarp?** Our userscript uses the existing TurboWarp button and transforms it into a CattyMod button. Your favorite Scratch mod gets its own place in the player!

### Step 3: Install the CattyMod userscript

1. Open Tampermonkey.
2. Create a new userscript.
3. Delete the default template.
4. Copy and paste the script below.
5. Press **Ctrl + S** to save.

```javascript
// ==UserScript==
// @name         CattyMod Button for Scratch
// @namespace    https://cattymod.app/
// @version      1.2.0
// @description  Replaces the TurboWarp button with CattyMod
// @match        https://scratch.mit.edu/*
// @icon         https://cattymod.app/assets/cattymod.svg
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const SELECTOR = 'button.button.sa-tw-button';
    const ICON = 'https://cattymod.app/assets/cattymod.svg';

    function convertURL(url) {
        const parsed = new URL(url);
        const id = parsed.pathname.match(/\/(\d+)\/?$/)?.[1];

        if (!id) return null;

        return `https://studio.cattymod.app/${parsed.search}#${id}`;
    }

    function addStyles() {
        if (document.getElementById('cattymod-styles')) return;

        const style = document.createElement('style');
        style.id = 'cattymod-styles';

        style.textContent = `
            button.sa-tw-button.cattymod-button {
                background-color: #1DB4FF !important;
                background-image: none !important;
            }

            button.sa-tw-button.cattymod-button::before {
                content: "" !important;
                display: inline-block !important;
                width: 24px !important;
                height: 24px !important;
                background: url("${ICON}") center / contain no-repeat !important;
            }
        `;

        document.head.appendChild(style);
    }

    function modifyButton(button) {
        if (button.classList.contains('cattymod-button')) return;

        button.title = 'CattyMod';
        button.setAttribute('aria-label', 'CattyMod');
        button.classList.add('cattymod-button');

        button.addEventListener('click', event => {
            event.preventDefault();
            event.stopImmediatePropagation();

            const url = convertURL(location.href);

            if (url) {
                window.open(url, '_blank', 'noopener');
            }
        }, true);
    }

    function scan() {
        addStyles();

        document.querySelectorAll(SELECTOR).forEach(modifyButton);
    }

    scan();

    new MutationObserver(scan).observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
```
CattyMod licenses this userscript under the MIT License.

## You're all set! 🎉

That's it! Head over to any Scratch project and look for the new **CattyMod button** in the project player.

![CattyMod Button](https://cattymod.app/assets/cm-button.png)

Click it, and the project will open in CattyMod in a new tab!

## Troubleshooting

**Can't see the CattyMod button?**

- Check that Scratch Addons is installed and enabled.
- Make sure the TurboWarp Button addon is turned on.
- Check that the CattyMod userscript is enabled in Tampermonkey.
- Refresh the Scratch project page.

**The button doesn't open CattyMod?**

Make sure you're viewing an actual Scratch project page with a valid project ID, and check that your browser isn't blocking the new tab.

</details>

<details>
    <summary>Navbar Button (Next to Ideas)</summary>
    
    
CattyMod lets you add a button into the Scratch navbar that directly opens CattyMod Studio.
## Installation

### Step 1: Install the required extensions

First, make sure you have this browser extension installed:

- [Scratch Addons](https://scratchaddons.com)

Install it if you haven't already.

### Step 2: Enable Customizable Navigation Bar

1. Open the Scratch Addons settings.
2. Find the **Customizable Navigation Bar** addon.
3. Make sure it's enabled.

### Step 3: Configure Addon

1. Click the dropdown (v) icon.
2. Scroll Down and click "Add Row".
3. Set the Name to `CattyMod` and URL to `https://studio.cattymod.app`.

## You're all set! 🎉

That's it! Head over to Scratch and click that cool item in the navbar.

![CattyMod Button](https://cattymod.app/assets/cattymod-navbar-icon.png)

Click it, and CattyMod will open. Note, to open the project in CattyMod by just clicking it, follow the guide above this one.

</details>
