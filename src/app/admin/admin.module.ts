import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  
import { AdminRoutingModule } from './admin-routing.module'; // ✅ Import admin routing
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectManagementComponent } from './project-management/project-management.component';
import { IssueManagementComponent } from './issue-management/issue-management.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { TestingComponent } from './testing/testing.component';

@NgModule({
  declarations: [
    AdminLayoutComponent, // ✅ Now exists
    DashboardComponent,
    ProjectManagementComponent,
    IssueManagementComponent,
    UserManagementComponent,
    TestingComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule, // ✅ Import routes
    RouterModule // ✅ Ensure RouterModule is included
  ],
  exports: [
    AdminLayoutComponent // ✅ Make Admin layout usable
  ]
})
export class AdminModule { }
