import { contextBridge, ipcRenderer } from "electron";

const context = {
    something: () => ipcRenderer.send('test')
};

declare global {
    interface Window {
        ipcMain: typeof context;
    }
}

contextBridge.exposeInMainWorld('ipcMain', context);

export {};