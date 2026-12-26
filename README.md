# vitaltest-smoke-test

Standalone static-site smoke-test repository for verifying the published **VitalTest `v0.1.0`** release from an external GitHub repository.

## What This Tests

- **GitHub Action**: `vitaltest-gh/VitalTest/apps/action@6731bd20d68a322d6bdffbea1ea7c418700d581b` (`v0.1.0`)
- **Pinned GHCR Runner Image**: `ghcr.io/vitaltest-gh/vitaltest-runner@sha256:0f2fe3a04e54d6065ea67bf04a1dfdf334a12a73def663976c2d79abed11f6ab` (resolved via `apps/action/image-digest.json` in the pinned action commit)
- **Trigger**: `pull_request` events modifying `site/**` (`.github/workflows/vitaltest.yml`)

## Contents

- `site/` — Static dogfood site copied from `VitalTest/demo/site/` (`index.html`, `styles.css`, `app.js`, `hero.bmp`).
- `.github/workflows/vitaltest.yml` — Checks out the PR base and head commits into `./base` and `./head` and runs the pinned VitalTest composite action in static mode.

## Preset Note

`.github/workflows/vitaltest.yml` uses `preset: c1-rate-latency` as configured. Note that `@vitaltest/presets` in `v0.1.0` only ships `budget-android-floor`, `tier2-jio-peak`, and `tier3-patchy-4g` as built-in presets; `c1-rate-latency.json` lives at `fixtures/presets/flake/c1-rate-latency.json` inside `vitaltest-gh/VitalTest`. If the PR run fails with `Unknown preset "c1-rate-latency"`, switch `preset: c1-rate-latency` to either `preset-file: fixtures/presets/flake/c1-rate-latency.json` or a built-in preset name.
