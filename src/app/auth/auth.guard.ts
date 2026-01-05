import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const userRole = localStorage.getItem('userRole'); // 🔹 Get role from localStorage

    if (userRole === 'admin') {
      return true;  // ✅ Allow Admins
    } else if (userRole === 'employee') {
      return true;  // ✅ Allow Employees
    } else {
      this.router.navigate(['/login']); // ❌ Redirect unauthorized users
      return false;
    }
  }
}
