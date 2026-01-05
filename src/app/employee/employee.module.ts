import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EmployeeRoutingModule } from './employee-routing.module';
import { EmployeeLayoutComponent } from './employee-layout/employee-layout.component';
import { EmployeeDashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { EmployeeTasksComponent } from './employee-tasks/employee-tasks.component';

@NgModule({
  declarations: [
    EmployeeLayoutComponent, 
    EmployeeDashboardComponent, // ✅ Correctly defined
    ProfileComponent,
    EmployeeTasksComponent
  ],
  imports: [
    CommonModule,
    EmployeeRoutingModule,
    RouterModule // ✅ Fix router-outlet issue
  ],
  exports: [
    EmployeeLayoutComponent
  ]
})
export class EmployeeModule { }
