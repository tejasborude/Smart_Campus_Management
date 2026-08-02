import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Sidebar } from './sidebar';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private apiUrl = `${environment.apiUrl}/menuslist`;

  constructor(private http: HttpClient) { }

   getMenuItems(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}