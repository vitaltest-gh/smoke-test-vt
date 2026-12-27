# vitaltest-smoke-test

Standalone static-site smoke-test repository for verifying the published **VitalTest `v0.2.0`** release from an external GitHub repository.

## What This Tests

- **GitHub Action**: `vitaltest-gh/VitalTest/apps/action@747e984a6e74140394ff1239a2f60c584363b8ad` (`v0.2.0`)
- **Pinned GHCR Runner Image**: `ghcr.io/vitaltest-gh/vitaltest-runner@sha256:c8234c44c7ef77ca662640c59e005e8210ee1bea0be6c0713acca60c539259c7` (resolved via `apps/action/image-digest.json` in the pinned action commit)
- **Preset**: built-in default (`india-4g-p20`)
- **Trigger**: `pull_request` events modifying `site/**` (`.github/workflows/vitaltest.yml`)

## Contents

- `site/` — Static dogfood site copied from `VitalTest/demo/site/` (`index.html`, `styles.css`, `app.js`, `hero.bmp`).
- `.github/workflows/vitaltest.yml` — Checks out the PR base and head commits into `./base` and `./head` and runs the pinned VitalTest composite action in static mode.
