import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PortalService, AuthResponse, AssignmentItem, Question, TestItem, UserSummary, SchoolClass, Subject, ModuleItem } from './services/portal.service';
import { LoginCardComponent } from './components/login-card/login-card.component';
import { DashboardShellComponent } from './components/dashboard-shell/dashboard-shell.component';

@Component({
  selector: 'app-root',
  imports: [LoginCardComponent, DashboardShellComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly portalService = inject(PortalService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  public username = '';
  public password = '';
  public authUser: AuthResponse | null = null;
  public classes: SchoolClass[] = [];
  public subjects: Subject[] = [];
  public modules: ModuleItem[] = [];
  public questions: Question[] = [];
  public tests: TestItem[] = [];
  public assignments: AssignmentItem[] = [];
  public users: UserSummary[] = [];
  public errorMessage = '';

  public ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.portalService.getClasses().subscribe((data) => (this.classes = data));
    this.portalService.getSubjects().subscribe((data) => (this.subjects = data));
    this.portalService.getModules().subscribe((data) => (this.modules = data));
    this.portalService.getQuestions().subscribe((data) => (this.questions = data));
    this.portalService.getTests().subscribe((data) => (this.tests = data));
    this.portalService.getUsers().subscribe((data) => (this.users = data));
  }

  public handleLogin(credentials: { username: string; password: string }): void {
    this.username = credentials.username;
    this.password = credentials.password;
    this.errorMessage = '';

    this.portalService.login(this.username, this.password).subscribe({
      next: (user) => {
        this.authUser = user;
        if (user.roles.includes('Student')) {
          this.portalService.getAssignments(user.userId).subscribe((data) => (this.assignments = data));
        }
      },
      error: () => {
        this.errorMessage = 'Invalid username or password';
      },
    });
  }

  public logout(): void {
    this.authUser = null;
    this.assignments = [];
    this.username = '';
    this.password = '';
  }

  public get roleLabel(): string {
    return this.authUser?.roles?.join(', ') ?? 'Guest';
  }
}
