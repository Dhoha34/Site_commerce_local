import { Component } from "@angular/core";
import { ModeToggleService } from "./mode-toggle.service";
import { Mode } from "./mode-toggle.model";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-mode-toggle",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "mode-toggle.component.html",
  styleUrls: ["mode-toggle.component.scss"],
})
export class ModeToggleComponent {
  isDarkMode: boolean = false;

  constructor(private modeToggleService: ModeToggleService) {
    this.modeToggleService.modeChanged$.subscribe((mode) => {
      this.isDarkMode = mode === Mode.DARK;
    });
  }

  toggle() {
    this.modeToggleService.toggleMode();
  }
}