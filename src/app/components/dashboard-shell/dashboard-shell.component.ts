import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AssignmentItem, Question, SchoolClass, TestItem, UserSummary, Subject, ModuleItem, AuthResponse } from '../../services/portal.service';
import { GridColumnConfig, SummaryMetric } from '../../models/dashboard.models';
import { DashboardHeaderComponent } from '../dashboard-header/dashboard-header.component';
import { DashboardHeroComponent } from '../dashboard-hero/dashboard-hero.component';
import { DataGridCardComponent } from '../data-grid-card/data-grid-card.component';
import { RoleIntroComponent } from '../role-intro/role-intro.component';
import { SummaryCardsComponent } from '../summary-cards/summary-cards.component';

@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [
    DashboardHeaderComponent,
    DashboardHeroComponent,
    DataGridCardComponent,
    RoleIntroComponent,
    SummaryCardsComponent,
  ],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.css',
})
export class DashboardShellComponent {
  @Input() public authUser: AuthResponse | null = null;
  @Input() public classes: SchoolClass[] = [];
  @Input() public subjects: Subject[] = [];
  @Input() public modules: ModuleItem[] = [];
  @Input() public questions: Question[] = [];
  @Input() public tests: TestItem[] = [];
  @Input() public assignments: AssignmentItem[] = [];
  @Input() public users: UserSummary[] = [];
  @Input() public roleLabel = 'Guest';

  @Output() public logoutRequested = new EventEmitter<void>();

  public readonly userColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'fullName', title: 'Name' },
    { field: 'username', title: 'Username' },
    { field: 'email', title: 'Email' },
  ];

  public readonly assessmentColumns: GridColumnConfig[] = [
    { field: 'title', title: 'Assessment' },
    { field: 'status', title: 'Status' },
    { field: 'dueDate', title: 'Due Date' },
  ];

  public readonly classColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'name', title: 'Class' },
    { field: 'section', title: 'Section' },
    { field: 'teacherId', title: 'Teacher ID' },
  ];

  public readonly teacherClassColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'name', title: 'Class' },
    { field: 'section', title: 'Section' },
  ];

  public readonly moduleColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'name', title: 'Module' },
    { field: 'description', title: 'Description' },
  ];

  public readonly studentColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'fullName', title: 'Student' },
    { field: 'email', title: 'Email' },
  ];

  public readonly assignmentColumns: GridColumnConfig[] = [
    { field: 'title', title: 'Title' },
    { field: 'description', title: 'Description' },
    { field: 'status', title: 'Status' },
    { field: 'dueDate', title: 'Due Date' },
  ];

  public readonly questionColumns: GridColumnConfig[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'text', title: 'Question' },
    { field: 'questionType', title: 'Type' },
    { field: 'difficulty', title: 'Difficulty' },
  ];

  public hasRole(role: string): boolean {
    return this.authUser?.roles?.includes(role) ?? false;
  }

  public get summaryMetrics(): SummaryMetric[] {
    return [
      { label: 'Classes', value: this.classes.length },
      { label: 'Subjects', value: this.subjects.length },
      { label: 'Questions', value: this.questions.length },
    ];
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

  public getSmartBoxMessage(section: string): string {
    switch (section) {
      case 'users':
        return `AI suggests reviewing ${this.users.length} users for role alignment and access updates.`;
      case 'assessments':
        return `AI highlights ${this.upcomingTests.length} upcoming assessments that may need attention.`;
      case 'classes':
        return `AI can flag class balance gaps across ${this.classes.length} active classrooms.`;
      case 'modules':
        return `AI recommends revisiting module sequencing for better learning flow.`;
      case 'students':
        return `AI can surface student progress trends from the current roster.`;
      case 'assignments':
        return `AI prioritizes pending work based on due dates and current status.`;
      case 'questions':
        return `AI can identify question patterns that need review or refresh.`;
      default:
        return 'AI insights are ready to support your next action.';
    }
  }

  public logout(): void {
    this.logoutRequested.emit();
  }
}
