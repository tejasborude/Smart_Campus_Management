import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SchoolClass } from './class';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  private apiUrl = `${environment.apiUrl}/classes`;

  constructor(private http: HttpClient) {}

  getClasses(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getClass(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  addClass(schoolClass: SchoolClass): Observable<any> {
    return this.http.post(this.apiUrl, schoolClass);
  }

  updateClass(id: string, schoolClass: SchoolClass): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, schoolClass);
  }

  deleteClass(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
