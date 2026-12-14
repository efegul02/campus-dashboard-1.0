# Campus Desktop App

## Run the development build

Double-click `Campus-Dev-Mode.bat` to open the source version in a desktop window. The window reloads whenever `site.html` is saved. Courses, tasks, notes, and other app data remain in the local app profile. Restart the app after changing desktop process files such as `main.cjs`.

## Build a Windows installer

1. Install Node.js 24 or a compatible version.
2. Open PowerShell in the project folder.
3. Run `npm ci`.
4. Run `npm run dist` to create a Windows installer in `release/`.

The installer creates Start menu and desktop shortcuts.

## Automatic updates

Packaged app builds check GitHub Releases for a newer version on startup, download it, and offer to restart and install it. The release workflow is in `.github/workflows/release.yml`. Increment the version in `package.json`, push changes to `main`, then push a matching `v<version>` tag. GitHub Actions builds and publishes the Windows installer.

The original 1.0.0 installer does not include updater support. Install the first updater-enabled release manually once; later releases can be installed from inside the app.
