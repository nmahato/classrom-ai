import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-role-intro',
  standalone: true,
  templateUrl: './role-intro.component.html',
  styleUrl: './role-intro.component.css',
})
export class RoleIntroComponent {
  @Input() public title = '';
  @Input() public description = '';
}
