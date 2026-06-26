import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { TextBoxModule } from '@progress/kendo-angular-inputs';

@Component({
  selector: 'app-login-card',
  standalone: true,
  imports: [FormsModule, KENDO_BUTTONS, TextBoxModule],
  template: `
    <section class="login-card">
      <h1>Online Classroom Portal</h1>
      <p>Sign in to access classes, subjects, modules, tests, and assignments.</p>
      <div class="form-field">
        <label>Username</label>
        <input kendoTextBox [(ngModel)]="username" name="username" />
      </div>
      <div class="form-field">
        <label>Password</label>
        <input kendoTextBox type="password" [(ngModel)]="password" name="password" />
      </div>
      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }
      <button kendoButton type="button" (click)="submit()">Login</button>
    </section>
  `,
  styles: `
    .login-card { max-width: 460px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; background: var(--kendo-color-app-surface); border: 1px solid var(--kendo-color-border); border-radius: 16px; padding: 20px; box-shadow: 0 8px 30px rgba(0,0,0,0.06); }
    .form-field { display: flex; flex-direction: column; gap: 6px; }
    .error { color: #c0392b; margin: 0; }
  `,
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
