const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nova', {
  getVersions: () => ipcRenderer.invoke('nova:versions'),
  launch: (version) => ipcRenderer.invoke('nova:launch', version),
  onProgress: (cb) => ipcRenderer.on('nova:progress', (_, p) => cb(p))
});
