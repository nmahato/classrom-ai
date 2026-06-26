import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { TextBoxModule } from '@progress/kendo-angular-inputs';

@Component({
  selector: 'app-login-card',
  standalone: true,
  imports: [FormsModule, KENDO_BUTTONS, TextBoxModule],
  templateUrl: './login-card.component.html',
  styleUrl: './login-card.component.css',
})
export class LoginCardComponent {
  @Input() public username = '';
  @Input() public password = '';
  @Input() public errorMessage = '';

  @Output() public loginRequested = new EventEmitter<{ username: string; password: string }>();

  public submit(): void {
    this.loginRequested.emit({ username: this.username, password: this.password });
  }
}
