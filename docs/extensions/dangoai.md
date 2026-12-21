---
slug: /extensions/dangoai
title: DangoAI
hide_table_of_contents: true
---

# DangoAI

DangoAI is an **AI** extension that lets you chat with AI chatbots from CattyMod. You can use it to create live NPCs, text-based adventure games, interactive characters, and much more!

DangoAI supports both **Online AI**, powered by CattyMod's AI API, and **Local AI**, powered by WebLLM and WebGPU.

Check it out at https://cattymod.app/extensions/

:::info
This extension is in **beta**. Give your feedback on [**CattyMod Feedback**](https://scratch.mit.edu/projects/1335032585/).
:::

## Online AI

Online AI uses `https://ai.cattymod.app/`. Unlike Local AI, it doesn't require your browser to download and run an AI model.

### `(Online AI chat in Group (group) with message (text))`

Sends a message to Online AI and returns its response.

Each group has its own conversation history, allowing you to create separate chatrooms. The AI remembers previous messages in the same group.

Online AI conversations are stored by the API and their IDs expire after one hour of inactivity.

### `Clear Online AI Group (group)`

Clears the saved conversation ID for a specific Online AI group. The next message sent to that group starts a new conversation.

## Local AI

Local AI runs directly in your browser using WebLLM and WebGPU.

:::warning
**Local AI is not recommended for every device.** It can use significant system resources, take a while to load, and may cause some pages to become unresponsive.
:::

### Enable Local AI

Below the two Online AI blocks, you'll find the **Enable Local AI** button.

Clicking it displays a confirmation because Local AI may use significant system resources.

Once enabled, the Local AI blocks appear underneath the button.

To hide them again, click **Disable Local AI**. Disabling Local AI does not require confirmation.

### `Set LLM to (AI Model v)`

Select the Local AI model. This block may take some time to run because the model needs to load into your browser.

### `(Chat in Group (group) with message (text))`

Select a chat group and send a message to Local AI.

Different groups have separate conversation histories.

### `Set groupwide prompt to (text)`

Set a prompt that should be remembered in all Local AI groups.

To clear it, use this block and set the input to completely nothing.

### `Set Personality for Group (group) to (personality)`

Set a prompt for the AI in a specific Local AI chatroom/group.

### `Clear Group (group)`

Clears all conversation data in a specific Local AI group.

This does not remove the groupwide prompt.

### `Clear all groups`

Clears all Local AI group conversation data.

This does not remove the groupwide prompt.

### `(current LLM)`

Gets the currently selected Local AI model. Responds `None` when no model is loaded.

### `(AI status)`

Responds with the current AI status. This is useful for displaying information to users.

### `(loading progress)`

Responds with the progress of loading the Local AI model.

If it is empty, nothing is currently happening. If it says `Model ready`, the AI is ready to use. Other values generally indicate that the model is loading.

### `(AI Error)`

Returns any errors encountered by Local AI.

You can report bugs through [CattyMod Feedback](https://scratch.mit.edu/projects/1335032585/).

## Notes

- Most major modern browsers support WebGPU, which powers WebLLM.
- Local AI models run on your device, so performance depends on your hardware.
- Larger models require more resources and may take longer to load.
- If a model causes problems, try a smaller model.
- Online AI and Local AI have separate conversation histories.
- Online AI requires an internet connection.
- Local AI requires a compatible browser and WebGPU support.
