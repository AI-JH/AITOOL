const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("api", {
  getTools: async () => {
    return ipcRenderer.invoke("tools:get");
  },
  addTool: async (tool) => {
    return ipcRenderer.invoke("tools:add", tool);
  },
  openExternal: async (url) => {
    return ipcRenderer.invoke("tools:open", url);
  }
});
