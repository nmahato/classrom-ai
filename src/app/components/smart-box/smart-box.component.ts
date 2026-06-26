import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-smart-box',
  standalone: true,
  templateUrl: './smart-box.component.html',
  styleUrl: './smart-box.component.css',
})
export class SmartBoxComponent {
  @Input() public message = 'AI insights are ready to support your next action.';
}
