---
slug: /reflect
hide_table_of_contents: true
---

# CattyMod Reflect

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cattymod/reflect)

CattyMod Reflect is a [TurboWarp Trampoline](https://trampoline.turbowarp.org) clone built to run on Cloudflare Workers. It is used by CattyMod to provide several Scratch-related services through a single endpoint.

Unlike a traditional Trampoline deployment, Reflect runs entirely on Cloudflare Workers, making use of its built-in caching and request handling capabilities.

## Live Preview

A public instance is available at [reflect.cattymod.app](https://reflect.cattymod.app).

The root URL redirects to the [CattyMod Reflect Docs](https://cattymod.app/docs/reflect).

## Hosting

We recommend using the Public Instance listed above, but you can host it yourself, if you would like to.

<details>
<summary>Online via Cloudflare</summary>

1. **Open the Reflect repository.**  
   Go to [cattymod/reflect](https://github.com/cattymod/reflect).

2. **Copy the Worker code.**  
   Open the `worker.js` file and click **Copy** to copy its contents.

3. **Sign in to Cloudflare.**  
   Visit the [Cloudflare Dashboard](https://dash.cloudflare.com) and sign in to your account.

4. **Create a new Worker.**  
   In the sidebar, navigate to **Build** → **Compute** → **Workers & Pages** → **Create Application** → **Start with Hello World!**

5. **Deploy your Worker.**  
   Enter a name for your Worker, then click **Deploy**.

6. **Replace the placeholder code.**  
   Once your Worker has been created, click **Edit Code**. Replace the existing placeholder code with the contents of `worker.js`.

7. **Deploy again.**  
   Click **Deploy** to publish your Reflect instance.

**You're all set!** 🎉

Your Reflect instance is now ready to use! Copy its URL from the address bar above the Worker preview.

**A small request:** Please remember to credit me in your app's credits for creating the proxy you're using.

**Want to try it out?** Head over to [CattyMod](https://studio.cattymod.app/settings#servers), select **Custom URL**, and paste your Worker URL.

</details>


<details>
<summary>Via Wrangler CLI</summary>

1. **Install the prerequisites.**  
   Make sure you have [Node.js](https://nodejs.org) and [Git](https://git-scm.com) installed.

2. **Clone the repository.**  
   Open a terminal and run:

   ```bash
   git clone https://github.com/cattymod/reflect.git
   ```

3. **Navigate to the project directory.**

   ```bash
   cd reflect
   ```

4. **Install Wrangler.**  
   If you're using npm, run:

   ```bash
   npm install -D wrangler@latest
   ```

5. **Start the development server.**

   ```bash
   npx wrangler dev
   ```

   Wrangler will start a local development server and display your Reflect URL in the terminal.

**You're all set!** 🎉

Copy the URL provided by Wrangler.

**Want to try it out?** Head over to [CattyMod](https://studio.cattymod.app/settings#servers), select **Custom URL**, and paste your Reflect URL.

</details>

## Features

Reflect provides a number of endpoints for working with Scratch services, including:

- **Scratch API:** Fetch project, user, and studio project information directly from the Scratch API.
- **Project Thumbnails:** Retrieve project thumbnails with support for resizing and WebP conversion.
- **User Avatars:** Retrieve user avatars using either a Scratch username or user ID.
- **Translation:** Access Scratch's translation service.
- **Text-to-Speech:** Generate speech audio using Scratch's text-to-speech service.
- **Caching:** Responses are cached using Cloudflare's Cache API to reduce unnecessary requests to upstream services.
- **Rate Limiting:** Certain endpoints have request limits to help prevent excessive usage.

## How to use Reflect

If you're migrating from TurboWarp, simply open [CattyMod](https://studio.cattymod.app) and it's enabled by default! 

If you're migrating from using Trampoline in your code, simply replace `trampoline.turbowarp.org` with `reflect.cattymod.app`.

If you're using it in your new code, follow the Docs below, and use `reflect.cattymod.app`.

## API Endpoints

All API endpoints are available under `/api` and `/proxy`, where applicable.

### Scratch API

| Endpoint | Description |
|---|---|
| `/api/projects/:id` | Get project information. |
| `/api/users/:username` | Get user information. |
| `/api/studios/:id/projects?offset=0` | Get projects from a studio. |

### Thumbnails

`/thumbnails/:id`

Returns a project's thumbnail.

| Parameter | Default | Maximum |
|---|---:|---:|
| `width` | 480 | 480 |
| `height` | 360 | 360 |

The endpoint supports WebP when the client requests it through the `Accept` header. Otherwise, it returns JPEG.

### User Avatars

| Endpoint | Description |
|---|---|
| `/avatars/:id` | Get an avatar using a Scratch user ID. |
| `/avatars/by-username/:username` | Get an avatar using a Scratch username. |

### Translation

`/translate/translate?language=:language&text=:text`

Uses Scratch's translation service to translate text into the requested language.

### Text-to-Speech

`/tts/synth?locale=:locale&gender=:gender&text=:text`

Generates speech audio using Scratch's synthesis service.

Supported gender values are `male` and `female`.

## Caching

Reflect uses Cloudflare's Cache API to cache successful upstream responses.

Cache durations vary depending on the endpoint:

- **Projects:** Up to 5 minutes, with dynamic expiration based on the project's token.
- **Users:** 24 hours.
- **Studio projects:** 6 hours.
- **Thumbnails:** 3 hours.
- **Avatars:** 6 hours.
- **Translations:** 30 days.
- **Text-to-Speech:** 7 days.

Caching helps reduce requests to Scratch's services and improves response times for frequently requested resources.

## Rate Limiting

Some endpoints have rate limits to prevent excessive requests.

| Endpoint | Limit |
|---|---:|
| Projects | 10 requests/minute |
| Users | 2 requests/minute |
| Studio projects | 10 requests/minute |
| Avatars | 10 requests/minute |
| Translation | 500 requests/minute |

Rate limits are tracked per client IP address.

## Configuration

Reflect supports an optional Cloudflare Worker environment variable:

| Variable | Description | Default |
|---|---|---|
| `ALLOW_ORIGINS` | Controls the allowed origins for cross-origin requests. | `*` |

When `ALLOW_ORIGINS` is not configured, requests from any origin are allowed.

## Code & License

View them on [cattymod/reflect on GitHub](https://github.com/cattymod/reflect#readme).
