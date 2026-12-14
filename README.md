# Campus

Campus is a personal, dark-themed desktop workspace for students. Organize your courses, tasks, weekly schedule, notes, and study files in one Windows app.

The app interface is currently in Turkish. It starts with no sample courses or personal information; users enter their own content.

## Features

- Add, edit, and search your courses and the concepts you plan to study.
- Track assignments and tasks with due dates.
- Build a weekly class schedule with times and locations.
- Write, search, and edit personal notes.
- Upload, download, and remove study files stored on this device.
- Keep course, task, schedule, and note data in the local app profile.
- Check GitHub Releases for updates and install downloaded updates after confirmation.

## Install on Windows

1. Download and run the [Campus 1.0.1 Windows installer](https://github.com/efegul02/campus-dashboard-1.0/releases/download/v1.0.1/Campus-Setup-1.0.1.exe).
2. Complete the setup wizard.
3. Launch Campus from the Start menu or desktop shortcut.

## Development

Install Node.js 24 or a compatible version, then run these commands from the project folder:

```powershell
npm ci
npm start
```

The development window reloads when `site.html` is saved. Build a Windows installer with:

```powershell
npm run dist
```

The installer is written to `release/`.

## Publish a release

1. Implement the change and increment the version in `package.json` (for example, `1.0.1` to `1.0.2`).
2. Push the changes to the `main` branch.
3. Create and push a matching version tag:

```powershell
git tag v1.0.2
git push origin v1.0.2
```

GitHub Actions builds the Windows installer and publishes it to GitHub Releases. Installed copies of Campus check for new releases on launch and offer to restart and install the downloaded update.

## Upgrade note

Version 1.0.0 does not contain the updater. Install version 1.0.1 from this repository once; later releases can be installed from within the app.

## License

No open-source license has been selected for this project yet.
