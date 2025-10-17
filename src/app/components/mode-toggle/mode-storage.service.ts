import { Injectable, InjectionToken } from "@angular/core";
import { Mode } from "./mode-toggle.model";


export const MODE_STORAGE_SERVICE = new InjectionToken<ModeStorage>('MODE_STORAGE');


export interface ModeStorage {
  
  save(mode: Mode): void;

  get(): Mode|null;
}


@Injectable({
  providedIn: 'root'
})
export class ModeLocalStorageService implements ModeStorage {
  save(mode: Mode): void {
    localStorage.setItem('mode', mode);
  }

  get(): Mode | null {
    return (localStorage.getItem('mode') as Mode) || null;
  }
}
