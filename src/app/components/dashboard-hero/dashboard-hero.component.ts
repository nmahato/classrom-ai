import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-hero',
  standalone: true,
  templateUrl: './dashboard-hero.component.html',
  styleUrl: './dashboard-hero.component.css',
})
export class DashboardHeroComponent {
  @Input() public fullName = '';
}
