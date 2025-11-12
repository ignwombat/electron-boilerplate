import { contextBridge } from "electron";

const otherContext = {
    something: () => console.log('Wow!')
};

declare global {
    interface Window {
        ipcOther: typeof otherContext;
    }
}

contextBridge.exposeInMainWorld('ipcOther', otherContext);

export {};