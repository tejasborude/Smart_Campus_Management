import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Register } from "./register";
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class RegisterService {


  private apiUrl = `${environment.apiUrl}/register`;

  constructor(private http: HttpClient) { }



  register(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}









