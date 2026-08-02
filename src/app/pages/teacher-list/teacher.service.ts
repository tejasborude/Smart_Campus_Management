import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Teacher } from './teacher';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  private apiUrl = `${environment.apiUrl}/teachers`;

  constructor(private http: HttpClient) {}

  getTeachers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getTeacher(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  addTeacher(teacher: Teacher): Observable<any> {
    return this.http.post(this.apiUrl, teacher);
  }

  updateTeacher(id: string, teacher: Teacher): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, teacher);
  }

  deleteTeacher(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
