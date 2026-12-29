# ngx-electron Guidelines

## `ngx-electronyzer` Electron API Parity
- Mirror only what Electron currently exposes via `require('electron')` in the renderer process.
- When an Electron upgrade removes an API from the renderer, remove it completely from `packages/core/projects/electron/src/lib/electron.service.ts`, `renderer.d.ts`, and `README.md`. Do **not** add fallbacks or shims (such as `window.process`) to emulate removed APIs.

## Versioning
- Use the **same version number** for both packages (`packages/core/package.json`, `packages/core/projects/electron/package.json`, and `packages/builder/package.json`).

## Release Notes
- Combine changes for `ngx-electronyzer` and `ngx-electronify` into a **single** GitHub release note.
- Include **only user-facing changes** (version upgrades, breaking changes, and migration notes). Omit internal changes such as `tsconfig` adjustments, TypeScript upgrades, `@types/node` bumps, or dev-only dependency updates.

## Angular CLI
- Use the globally installed Angular CLI (`ng`) directly instead of `npx ng` or `npx @angular/cli@latest`.
