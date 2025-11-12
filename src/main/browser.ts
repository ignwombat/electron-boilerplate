import { BrowserWindow } from 'electron';
import { join, resolve } from 'node:path';

const createBrowserWindow = () => {
    const window = new BrowserWindow({
        darkTheme: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            preload: resolve('app', 'preload', 'index.js')
        },

        minWidth: 300,
        minHeight: 400,
        width: 600,
        height: 800
    });

    window.loadFile(join('..', 'dist', 'index.html'));
    window.webContents.toggleDevTools();
}

export default createBrowserWindow;