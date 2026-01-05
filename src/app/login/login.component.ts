import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isAdminMode: boolean = false;

  employeeData = { employeeId: '', password: '' };
  adminData = { adminId: '', password: '' };
  errorMessage: string = '';  // ✅ Store error messages

  constructor(private router: Router) {}

  toggleAdminMode(mode: boolean): void {
    this.isAdminMode = mode;
    this.errorMessage = '';  // ✅ Clear error message when switching
  }

  onEmployeeLogin(): void {
    this.errorMessage = '';
  
    // ✅ Convert input to uppercase automatically
    this.employeeData.employeeId = this.employeeData.employeeId.toUpperCase();
  
    if (!this.employeeData.employeeId.startsWith('EMP_')) {
      this.errorMessage = 'Invalid Employee ID format. Use EMP_<id>';
      return;
    }
  
    if (this.employeeData.employeeId.startsWith('L_') || this.employeeData.employeeId.startsWith('SL_')) {
      this.errorMessage = '❌ Admins must log in through the Admin Panel!';
      return;
    }
  
    if (this.employeeData.employeeId === 'EMP_123' && this.employeeData.password === 'password') {
      localStorage.setItem('userRole', 'employee');
      this.router.navigate(['/employee/dashboard']);
    } else {
      this.errorMessage = 'Invalid Employee credentials!';
    }
  }
  
  onAdminLogin(): void {
    this.errorMessage = '';
  
    // ✅ Convert input to uppercase automatically
    this.adminData.adminId = this.adminData.adminId.toUpperCase();
  
    if (!this.adminData.adminId.startsWith('L_') && !this.adminData.adminId.startsWith('SL_')) {
      this.errorMessage = 'Invalid Admin ID format. Use L_<id> or SL_<id>';
      return;
    }
  
    if (this.adminData.adminId.startsWith('EMP_')) {
      this.errorMessage = '❌ Employees must log in through the Employee Panel!';
      return;
    }
  
    if (this.adminData.adminId === 'L_001' && this.adminData.password === 'adminpass') {
      localStorage.setItem('userRole', 'admin');
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.errorMessage = 'Invalid Admin credentials!';
    }
  }
  
}
