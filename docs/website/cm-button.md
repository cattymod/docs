---
slug: /cm-button
hide_table_of_contents: true
---

# CattyMod Button

CattyMod now has a Custom Userscript for Tampermonkey. This lets you add a button to Scratch that lets you open a project in CattyMod.

## Step 1
Download [Scratch Addons](https://scratchaddons.com) and [Tampermonkey](https://www.tampermonkey.net/) onto your browser.

## Step 2
Enable the "TurboWarp Button". Don't worry, your favorite Scratch Mod is going to be there soon!

## Step 3
In Tampermonkey, copy and paste this script into a new userscript, then press Ctrl+S to save.

```// ==UserScript==
// @name         CattyMod Button for Scratch
// @namespace    https://cattymod.app/
// @version      1.1.0
// @description  Replaces the TurboWarp button with CattyMod
// @match        https://scratch.mit.edu/*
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

        // Change the actual button
        button.title = 'CattyMod';
        button.setAttribute('aria-label', 'CattyMod');
        button.classList.add('cattymod-button');

        // Replace the original click action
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

## And, DONE!
You now have the cool CattyMod Button in the Scratch Player!

![CattyMod Button](https://cattymod.app/assets/cm-button.png)
