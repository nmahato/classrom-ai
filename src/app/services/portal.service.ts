import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AuthResponse {
  userId: number;
  username: string;
  fullName: string;
  email: string;
  roles: string[];
}

export interface SchoolClass { id: number; name: string; section: string; teacherId: number; }
export interface Subject { id: number; name: string; description: string; }
export interface ModuleItem { id: number; name: string; description: string; subjectId: number; }
export interface Question { id: number; text: string; questionType: string; optionsJson: string; correctAnswersJson: string; subjectId: number; moduleId: number; difficulty: string; }
export interface TestItem { id: number; title: string; description: string; classId: number; subjectId: number; moduleId: number; status: string; dueDate: string; }
export interface AssignmentItem { id: number; title: string; description: string; classId: number; subjectId: number; moduleId: number; assignedToUserId: number; status: string; dueDate: string; }
export interface UserSummary { id: number; username: string; fullName: string; email: string; }

@Injectable({ providedIn: 'root' })
export class PortalService {
  private readonly apiUrl = 'http://localhost:5180/api';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, { username, password });
  }

  getClasses(): Observable<SchoolClass[]> { return this.http.get<SchoolClass[]>(`${this.apiUrl}/portal/classes`); }
  getSubjects(): Observable<Subject[]> { return this.http.get<Subject[]>(`${this.apiUrl}/portal/subjects`); }
  getModules(): Observable<ModuleItem[]> { return this.http.get<ModuleItem[]>(`${this.apiUrl}/portal/modules`); }
  getQuestions(): Observable<Question[]> { return this.http.get<Question[]>(`${this.apiUrl}/portal/questions`); }
  getTests(): Observable<TestItem[]> { return this.http.get<TestItem[]>(`${this.apiUrl}/portal/tests`); }
  getAssignments(userId: number): Observable<AssignmentItem[]> { return this.http.get<AssignmentItem[]>(`${this.apiUrl}/portal/assignments/${userId}`); }
  getUsers(): Observable<UserSummary[]> { return this.http.get<UserSummary[]>(`${this.apiUrl}/portal/users`); }
}
