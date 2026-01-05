import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeeLayoutComponent } from './employee-layout/employee-layout.component';
import { EmployeeDashboardComponent } from './dashboard/dashboard.component';
import { EmployeeTasksComponent } from './employee-tasks/employee-tasks.component'; // ✅ Corrected Import
import { ProfileComponent } from './profile/profile.component'; // ✅ Assuming you have a Profile component
import { AuthGuard } from '../auth/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: EmployeeLayoutComponent,
    canActivate: [AuthGuard], // ✅ Protect Employee routes
    children: [
      { path: 'dashboard', component: EmployeeDashboardComponent },
      { path: 'task-management', component: EmployeeTasksComponent }, // ✅ Updated path
      { path: 'profile', component: ProfileComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' } // ✅ Default to dashboard
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmployeeRoutingModule {}
