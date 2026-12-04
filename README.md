# Production Edits

A React Native (Expo) app for solving everyday media-production problems — video, voice and image editing — that runs on web, iOS and Android. Processing happens on the user's device; files are never uploaded.

**Live:** https://abdulrehman043.github.io/production-edits/

## Tools

| Area | Tool | Status |
| --- | --- | --- |
| Video | Green Screen — chroma key with color / image / video / transparent backgrounds, webcam support, PNG & video export | ✅ Live |
| Video | Trim & Cut, Auto Captions, Reframe | Planned |
| Voice & Audio | Noise Removal, Loudness Normalize | Planned |
| Image | Background Removal, Thumbnail Maker | Planned |

## How it's built

- **Expo Router** app in `src/app/`; the tool list lives in `src/lib/tools.ts`.
- Heavy media tools are self-contained WebGL/HTML pages in `public/tools/`.
  - Web: embedded same-origin via `<iframe>` (`src/components/ToolFrame.web.tsx`).
  - iOS/Android: loaded from the deployed site in a `WebView` (`src/components/ToolFrame.tsx`).
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Develop

```bash
npm install
npm run web        # browser
npm run ios        # needs a dev build (react-native-webview has native code)
npm run android
npm run typecheck
npm run build:web  # static export to dist/
```

## Adding a tool

1. Add an entry to `CATEGORIES` in `src/lib/tools.ts` with `status: 'live'` and an `href`.
2. Create the route under `src/app/` (e.g. `src/app/audio/denoise.tsx`).
3. Either build it in React Native directly, or drop a self-contained page in `public/tools/` and render it with `<ToolFrame path="tools/<file>.html" />`.
