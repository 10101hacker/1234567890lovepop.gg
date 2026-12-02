# Batcher v0.7.1 — Browser edition

This repository hosts the standalone Batcher interface. It contains 23 workspaces and browser-based media tools. It deliberately uses browser mode on static hosting.

## Publish on GitHub Pages

In repository Settings > Pages, select Deploy from a branch, then main and / (root). Save and check the resulting deployment. Open the URL displayed by GitHub in Safari. This repository is public; never commit personal files, credentials, or API keys.

## Install on iPad

Open the HTTPS site in Safari, use Share > Add to Home Screen. Load the website online once before testing airplane mode. Offline caching covers only the application shell; search, remote providers and external model servers require a connection. Safari may reclaim storage. An SVG icon is included; the exact home-screen appearance and iPad compatibility need device testing.

## Scope

The static site has no native Python or GPU backend. It is not an unrestricted social downloader. Use owned or authorized media. The local AI assistant is command-based, not full language-model inference. Advanced models, live APIs and background server processing require a separate authenticated service. The earlier full backend ZIP has not been uploaded here. Do not expose an unprotected backend or place secrets in public client code.

## Verification

The browser-edition source is committed with the manifest, service worker and icon. GitHub Pages activation and real iPad testing are still pending. No paid services are configured.
