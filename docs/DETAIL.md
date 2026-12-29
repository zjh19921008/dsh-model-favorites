# Star Models (dsh-star-models)

Favorite the models you use often in the composer model picker, and pin them to the top of the menu under Favorites. Favorites apply to every session.

## What it does

- Every model in the picker gets a star button on its right; click it to favorite or unfavorite that model.
- Favorited models stay pinned in the Favorites group at the very top of the menu instead of sitting inside their provider group.
- Hovering a favorited model shows the plan it belongs to: `DeepSeek Account`, `MiniMax Plan`, `OpenCode Go`, `Qwen Token Plan`. Models that are not favorited show their name only.
- Clicking the model itself still switches models the official way; search, reasoning effort, and load-failure hints behave as before.
- Disabling the plugin restores the official model picker immediately. The favorites stay in the browser and come back when the plugin is enabled again.

## How it relates to the official model picker

This plugin takes over the composer's model picker through the public `conversation.input.model` slot and relies on the official client component `dsh-client-ui-model-selection` (see `dsh.client.inject` in `package.json`). The two replace each other rather than coexist: with this plugin enabled the menu is rendered by this plugin, and disabling it restores the official picker immediately.

The plugin uses only public client services (`modelDirectories`, `sessions`, `locale`) and depends on no Harness Client internal module. A future DSH release that changes the slot's owner props or the service contract may require an update.

## Known limitation

While the plugin is enabled, the model menu **does not render other plugins' contributions to the `conversation.input.model.label` and `conversation.input.model.options` child slots** (for example agent-team's team-mode row).

The reason is the slot registry: one child slot key can be declared by only one entry, and that declaration belongs to the official model picker. This plugin cannot declare the same key again — version 1.2.0 failed at startup with `already declared` for exactly that reason. The trade-off is deliberate rather than a defect; disabling this plugin restores the official model menu and its other plugins' contributions at once.

## Data and privacy

- The favorites list is written only to this browser's `localStorage`, under the key `dsh-star-models/v1`.
- Nothing is uploaded, nothing is written into sessions, no model configuration is changed, and no new network request is made.
- If the browser blocks local storage, favorites still work for the current page session but are lost on reload.
- Clearing site data clears the favorites list as well.

## Credits

The picker interaction design (a star button next to each model plus a pinned Favorites group) references the model picker of [OpenChamber](https://github.com/openchamber/openchamber) (MIT licensed). The implementation in this repository is independent, and both the repository and the homepage link of the plugin market entry point at this project only.

## Installation

Add this repository's market index as a custom source in DSH's Plugin Market:

```
https://raw.githubusercontent.com/zjh19921008/dsh-star-models/main/market/index.json
```

When raw.githubusercontent.com is unreachable, use the mirror:

```
https://cdn.jsdelivr.net/gh/zjh19921008/dsh-star-models@main/market/index.json
```

After the install, reload the page and open the composer's model picker to see the stars. The repository can also be installed as a local plugin (Plugins → Add plugin).

Repository and full documentation: https://github.com/zjh19921008/dsh-star-models#readme
