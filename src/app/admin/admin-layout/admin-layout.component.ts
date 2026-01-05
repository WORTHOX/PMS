import { Component, HostListener, ElementRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent {
  sidebarOpen: boolean = false;  // Sidebar initially closed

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
    localStorage.removeItem('userRole'); // Clears login session
    this.router.navigate(['/login']); // Redirects to login page
  }
}
