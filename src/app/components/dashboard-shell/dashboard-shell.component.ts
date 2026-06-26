import { Component, EventEmitter, Input, Output } from '@angular/core';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
import { KENDO_LAYOUT } from '@progress/kendo-angular-layout';
import { GridModule } from '@progress/kendo-angular-grid';
import { AssignmentItem, Question, SchoolClass, TestItem, UserSummary, Subject, ModuleItem, AuthResponse } from '../../services/portal.service';

@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [KENDO_BUTTONS, KENDO_LAYOUT, GridModule],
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

  public hasRole(role: string): boolean {
    return this.authUser?.roles?.includes(role) ?? false;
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
