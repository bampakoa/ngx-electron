export interface ElectronAPI {
  ipcRenderer: Electron.IpcRenderer;
  webFrame: Electron.WebFrame;
  crashReporter: Electron.CrashReporter;
  nativeImage: typeof Electron.nativeImage;
  shell: Electron.Shell;
}

declare global {
  interface Window {
    electron: ElectronAPI;
    require: any;
  }
}
