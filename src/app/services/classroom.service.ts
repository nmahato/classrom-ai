import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ClassroomItem {
  id: number;
  title: string;
  instructor: string;
  schedule: string;
  capacity: number;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class ClassroomService {
  private readonly apiUrl = 'http://localhost:5180/api/classroom';

  constructor(private http: HttpClient) {}

  getClassrooms(): Observable<ClassroomItem[]> {
    return this.http.get<ClassroomItem[]>(this.apiUrl);
  }
}
