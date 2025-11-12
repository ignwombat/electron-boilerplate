import { app } from 'electron';
import createBrowserWindow from './browser';

import './ipc';

app.on('ready', () => {
    createBrowserWindow();
});