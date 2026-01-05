import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class EmployeeDashboardComponent { 
  sidebarOpen: boolean = false; // Sidebar initially closed
  
    constructor(private router: Router) {}
  
    toggleSidebar(): void {
      this.sidebarOpen = !this.sidebarOpen; // Toggle sidebar visibility
    }
  
    logout(): void {
      localStorage.removeItem('userRole'); // Clear login session
      this.router.navigate(['/login']); // Redirect to login page
    }
}
