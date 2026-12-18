const { app, BrowserWindow, shell, protocol, net } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// Serve the built Vite app over a private app:// scheme so BrowserRouter paths
// like /foundation and /profile work inside the desktop app.
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true }
  }
]);

const DIST = path.join(__dirname, '..', 'dist');

function resolveAsset(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/^\/+/, '');
  if (!clean) return path.join(DIST, 'index.html');
  const candidate = path.join(DIST, clean);
  const ext = path.extname(candidate);
  if (ext && !clean.startsWith('..')) return candidate;
  return path.join(DIST, 'index.html');
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1024,
    minHeight: 700,
    title: 'SankalpPrep',
    backgroundColor: '#f2f7ff',
    autoHideMenuBar: true,
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.setMenuBarVisibility(false);

  // External links open in the default browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('app://')) {
      event.preventDefault();
      if (url.startsWith('http://') || url.startsWith('https://')) shell.openExternal(url);
    }
  });

  const smoke = process.argv.includes('--smoke');
  if (smoke) {
    win.webContents.once('did-finish-load', async () => {
      try {
        await new Promise(r => setTimeout(r, 2500));
        const info = await win.webContents.executeJavaScript(
          `JSON.stringify({ url: location.href, title: document.title, text: document.body.innerText.slice(0, 80), hasRoot: !!document.getElementById('root')?.children.length })`
        );
        console.log('SMOKE_RESULT ' + info);
      } catch (err) {
        console.log('SMOKE_ERROR ' + err.message);
      }
      app.quit();
    });
  }

  win.loadURL('app://bundle/');
}

app.whenReady().then(() => {
  protocol.handle('app', request => {
    const url = new URL(request.url);
    return net.fetch(pathToFileURL(resolveAsset(url.pathname)).toString());
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
