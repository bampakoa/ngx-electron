---
name: upgrade-ngx-electron
description: >-
  Use this skill when upgrading Angular or Electron in the ngx-electron monorepo
  (`packages/core` / `ngx-electronyzer` and `packages/builder` / `ngx-electronify`),
  or when verifying both packages against a sample Angular app in Electron.
---

# Upgrading `ngx-electron`

## 1. Check Latest Versions
Query npm for latest versions of:
- `@angular/core`, `@angular/cli`
- `@angular-devkit/architect`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@schematics/angular`
- `electron`, `electron-devtools-installer`
- `typescript`, `@types/node`

## 2. Upgrade `packages/core` (`ngx-electronyzer`)
1. Run `ng update @angular/core @angular/cli` in `packages/core`.
2. Upgrade `electron` in `packages/core/package.json` (`devDependencies`) and update `peerDependencies.electron` in `packages/core/projects/electron/package.json` to match the major version (e.g. `^45.0.0`).
3. Keep `version` in sync between `packages/core/package.json` and `packages/core/projects/electron/package.json`.
4. Run `npm run build` and `npm test -- --watch=false`.

## 3. Upgrade `packages/builder` (`ngx-electronify`)
1. `packages/builder` has no `angular.json`, so update `@angular-devkit/*`, `@schematics/angular`, `electron`, `typescript`, and `@types/node` directly in `packages/builder/package.json` and run `npm install`.
2. Set `version` to match `packages/core/package.json` and `packages/core/projects/electron/package.json`.
3. Run `npm run build` and fix any TypeScript/tsconfig deprecations or declaration portability errors.

## 4. Verify Both Packages in a Scratch Angular App
1. Pack both built packages with `npm pack` into a temporary directory outside the repo (`packages/core/dist/electron` and `packages/builder/dist`).
2. Create a fresh Angular app in that scratch directory (`ng new sample-app --interactive=false --ai-config=none --skip-git --skip-tests`).
3. Install `ngx-electronyzer-*.tgz` and `electron`, inject `ElectronService` in `App`, and run `ng build`.
4. Install `ngx-electronify-*.tgz` as a devDependency and run `ng generate ngx-electronify:ng-add --project=sample-app`.
5. Ensure Electron's binary is downloaded (`node node_modules/electron/install.js` if `node_modules/electron/dist/electron.exe` is missing).
6. **Before launching Electron**, unset `ELECTRON_RUN_AS_NODE` (`Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue` in PowerShell) so Electron does not start in Node mode.
7. Verify `require('electron')` keys in the renderer process against `ElectronAPI` / `ElectronService`. If any property is no longer exposed, remove it completely (see `AGENTS.md`).
8. Verify `ng run sample-app:desktop` opens the Electron window and renders `sample-app` with zero console errors.
