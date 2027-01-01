const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nova', {
  login: (username) => ipcRenderer.invoke('nova:login', username),
  launch: (version) => ipcRenderer.invoke('nova:launch', version),
  onProgress: (cb) => ipcRenderer.on('nova:progress', (_, p) => cb(p))
});