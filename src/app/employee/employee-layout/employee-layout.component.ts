import { Component, HostListener, ElementRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-layout',
  templateUrl: './employee-layout.component.html',
  styleUrls: ['./employee-layout.component.css']
})
export class EmployeeLayoutComponent {
  sidebarOpen: boolean = false;

  constructor(private router: Router, private elementRef: ElementRef) {}

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  @HostListener('document:click', ['$event'])
  closeSidebarOnClickOutside(event: Event): void {
    const sidebar = this.elementRef.nativeElement.querySelector('.sidebar');
    const menuButton = this.elementRef.nativeElement.querySelector('.menu-btn');

    if (
      this.sidebarOpen &&
      sidebar &&
      !sidebar.contains(event.target as Node) &&
      !menuButton?.contains(event.target as Node)
    ) {
      this.sidebarOpen = false;
    }
  }

  logout(): void {
    localStorage.removeItem('userRole');
    this.router.navigate(['/login']);
  }
}
