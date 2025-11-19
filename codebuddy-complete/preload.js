
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld("api", {
  saveApiKey: (key) => ipcRenderer.invoke("save-api-key", key),
  loadApiKey: () => ipcRenderer.invoke("load-api-key"),
  generateCode: (data) => ipcRenderer.invoke("generate-code", data)
});
