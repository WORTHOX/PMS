// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class LoginService {
//   private baseUrl = 'http://localhost:8080/login'; // Adjust if needed

//   constructor(private http: HttpClient) {}

//   employeeLogin(employeeId: string, password: string): Observable<any> {
//     return this.http.post(`${this.baseUrl}/employee`, { employeeId, password });
//   }

//   adminLogin(adminId: string, password: string): Observable<any> {
//     return this.http.post(`${this.baseUrl}/admin`, { adminId, password });
//   }
// }
