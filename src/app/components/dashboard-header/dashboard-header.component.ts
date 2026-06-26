import { Component, EventEmitter, Input, Output } from '@angular/core';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { KENDO_LAYOUT } from '@progress/kendo-angular-layout';
import { AuthResponse } from '../../services/portal.service';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [KENDO_BUTTONS, KENDO_LAYOUT],
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.css',
})
export class DashboardHeaderComponent {
  @Input() public authUser: AuthResponse | null = null;
  @Input() public roleLabel = 'Guest';

  @Output() public logoutRequested = new EventEmitter<void>();

  public logout(): void {
    this.logoutRequested.emit();
  }
}
