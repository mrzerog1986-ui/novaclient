const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const VERSION_MANIFEST_URL = 'https://piston-meta.mojang.com/mc/game/version_manifest_v2.json';
let versionCache = null;

async function fetchVersions() {
  if (versionCache) return versionCache;
  const res = await fetch(VERSION_MANIFEST_URL);
  const data = await res.json();
  // Alle Versionen: neueste zuerst (Mojang liefert sie in dieser Reihenfolge)
  versionCache = data.versions.map(v => ({
    id: v.id,
    type: v.type, // release | snapshot | old_beta | old_alpha
    releaseTime: v.releaseTime
  }));
  return versionCache;
}

ipcMain.handle('nova:versions', async () => {
  try {
    const versions = await fetchVersions();
    return { ok: true, latest: versions.find(v => v.type === 'release')?.id, versions };
  } catch (e) {
    return { ok: false, error: e.message };
  }
});

ipcMain.handle('nova:launch', async (_e, version) => {
  // TODO: echte Installation/Start über Minecraft-Launch-Bibliothek
  return { ok: true, version };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    frame: false,
    titleBarStyle: 'hidden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });
  win.loadFile('ui/index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
