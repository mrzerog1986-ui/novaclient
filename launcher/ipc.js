const { ipcMain } = require('electron');
const { Client, Authenticator } = require('minecraft-launcher-core');
const path = require('path');

ipcMain.handle('nova:login', async (_, username) => {
  // Offline-Login für den Anfang; Microsoft-Login später einbaubar
  return { username, type: 'offline' };
});

ipcMain.handle('nova:launch', async (_, version) => {
  const launcher = new Client();
  const opts = {
    authorization: Authenticator.getAuth('Spieler'),
    root: path.join(require('os').homedir(), '.novaclient'),
    version: { number: version || '1.21.1', type: 'release' },
    memory: { max: '4G', min: '2G' }
  };
  launcher.launch(opts);
  launcher.on('debug', (e) => console.log(e));
  launcher.on('progress', (p) => {
    require('electron').BrowserWindow.getAllWindows()[0]
      .webContents.send('nova:progress', p);
  });
  return true;
});