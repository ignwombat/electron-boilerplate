import { ipcMain } from 'electron';

ipcMain.on('test', e => {
    console.log('Test event!');
});