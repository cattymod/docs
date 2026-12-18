---
slug: /reflect
hide_table_of_contents: true
---

# CattyMod Reflect

CattyMod Reflect is a [TurboWarp Trampoline](https://trampoline.turbowarp.org) clone built to run on Cloudflare Workers. It is used by CattyMod to provide several Scratch-related services through a single endpoint.

Unlike a traditional Trampoline deployment, Reflect runs entirely on Cloudflare Workers, making use of its built-in caching and request handling capabilities.

## Live Preview

A public instance is available at [reflect.cattymod.app](https://reflect.cattymod.app).

The root URL redirects to the [CattyMod Reflect Docs](https://cattymod.app/docs/reflect).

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
