import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KENDO_NAVIGATION } from '@progress/kendo-angular-navigation';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { KENDO_LAYOUT } from '@progress/kendo-angular-layout';
import { GridModule } from '@progress/kendo-angular-grid';
import { TextBoxModule } from '@progress/kendo-angular-inputs';
import { PortalService, AuthResponse, AssignmentItem, Question, TestItem, UserSummary, SchoolClass, Subject, ModuleItem } from './services/portal.service';

@Component({
  selector: 'app-root',
  imports: [KENDO_NAVIGATION, KENDO_BUTTONS, KENDO_LAYOUT, GridModule, FormsModule, TextBoxModule],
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

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.portalService.getClasses().subscribe((data) => this.classes = data);
    this.portalService.getSubjects().subscribe((data) => this.subjects = data);
    this.portalService.getModules().subscribe((data) => this.modules = data);
    this.portalService.getQuestions().subscribe((data) => this.questions = data);
    this.portalService.getTests().subscribe((data) => this.tests = data);
    this.portalService.getUsers().subscribe((data) => this.users = data);
  }

  public login(): void {
    this.errorMessage = '';
    this.portalService.login(this.username, this.password).subscribe({
      next: (user) => {
        this.authUser = user;
        if (user.roles.includes('Student')) {
          this.portalService.getAssignments(user.userId).subscribe((data) => this.assignments = data);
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
  }

  public hasRole(role: string): boolean {
    return this.authUser?.roles?.includes(role) ?? false;
  }

  public get roleLabel(): string {
    return this.authUser?.roles?.join(', ') ?? 'Guest';
  }

  public get teacherClasses(): SchoolClass[] {
    if (!this.authUser || !this.hasRole('Teacher')) {
      return [];
    }

    return this.classes.filter((schoolClass) => schoolClass.teacherId === this.authUser?.userId);
  }

  public get studentUsers(): UserSummary[] {
    return this.users.filter((user) => /student/i.test(user.fullName) || /student/i.test(user.username));
  }

  public get upcomingTests(): TestItem[] {
    return this.tests.slice(0, 5);
  }
}
