import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';
import { ElectronAPI } from './renderer';

@Service()
export class ElectronService {
  private _electron: ElectronAPI =
    inject(DOCUMENT).defaultView?.require?.('electron');

  constructor() {
    if (!this.isElectronApp) {
      console.warn(
        'Electron API is unavailable! Please check that your application is not running in the browser and node integration is enabled.'
      );
    }
  }

  get isElectronApp(): boolean {
    return !!this._electron;
  }

  get ipcRenderer(): Electron.IpcRenderer {
    return this._electron?.ipcRenderer;
  }

  get webFrame(): Electron.WebFrame {
    return this._electron?.webFrame;
  }

  get crashReporter(): Electron.CrashReporter {
    return this._electron?.crashReporter;
  }

  get nativeImage(): typeof Electron.nativeImage {
    return this._electron?.nativeImage;
  }

  get shell(): Electron.Shell {
    return this._electron?.shell;
  }
}
