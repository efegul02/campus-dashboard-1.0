const { app, BrowserWindow, shell, dialog } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { autoUpdater } = require('electron-updater');

function createWindow() {
  const window = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 760,
    minHeight: 600,
    title: 'Campus — Kişisel çalışma alanı',
    backgroundColor: '#101116',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  window.loadFile(path.join(__dirname, 'site.html'));
  // In the source version, refresh the app automatically when its UI is edited.
  if (!app.isPackaged) {
    let reloadTimer;
    fs.watch(path.join(__dirname, 'site.html'), () => {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => window.webContents.reloadIgnoringCache(), 180);
    });
  }
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  return window;
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.campus.studentdashboard');
  let window = createWindow();
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  if (app.isPackaged) {
    autoUpdater.on('update-downloaded', async (info) => {
      if (!window || window.isDestroyed()) return;
      const result = await dialog.showMessageBox(window, {
        type: 'info',
        title: 'Campus güncellemesi hazır',
        message: `Campus ${info.version} güncellemesi indirildi.`,
        detail: 'Güncellemeyi şimdi kurup uygulamayı yeniden başlatabilirsin.',
        buttons: ['Şimdi yeniden başlat', 'Daha sonra'],
        defaultId: 0,
        cancelId: 1
      });
      if (result.response === 0) autoUpdater.quitAndInstall();
    });
    autoUpdater.checkForUpdatesAndNotify().catch((error) => {
      console.warn('Güncelleme kontrolü yapılamadı:', error.message);
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) window = createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
