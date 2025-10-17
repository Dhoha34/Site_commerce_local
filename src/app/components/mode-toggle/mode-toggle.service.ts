import { DOCUMENT } from "@angular/common";
import { Inject, Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Mode } from "./mode-toggle.model";

@Injectable({
  providedIn: 'root',
})
export class ModeToggleService {
  private currentMode: Mode = Mode.LIGHT; // Mode initial par défaut
  private modeChangedSubject = new BehaviorSubject(this.currentMode);
  modeChanged$: Observable<Mode>;

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.modeChanged$ = this.modeChangedSubject.asObservable();
    this.init();
  }


  private updateCurrentMode(mode: Mode) {
    this.currentMode = mode;
    this.modeChangedSubject.next(this.currentMode);
    localStorage.setItem('mode', this.currentMode); // Sauvegarde le mode dans le localStorage
  
    // Appliquer le thème Bootstrap
    this.document.body.setAttribute('data-bs-theme', mode);
  }

  /**
   * Fonction d'initialisation pour définir le mode par défaut
   * Si aucun mode n'est défini, utilise la préférence du système (dark ou light)
   */
  private init() {
    const savedMode = localStorage.getItem('mode') as Mode; // Récupère le mode sauvegardé
    if (savedMode) {
      this.updateCurrentMode(savedMode); // Utilise le mode sauvegardé
    } else {
      const deviceMode = window.matchMedia("(prefers-color-scheme: dark)");
      if (deviceMode.matches) {
        this.updateCurrentMode(Mode.DARK);
      } else {
        this.updateCurrentMode(Mode.LIGHT);
      }
    }
  }

  /**
   * Permet de basculer entre les modes
   */
  toggleMode() {
    const newMode = this.currentMode === Mode.LIGHT ? Mode.DARK : Mode.LIGHT;
    this.updateCurrentMode(newMode);
  }
}