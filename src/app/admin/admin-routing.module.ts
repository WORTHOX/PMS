import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectManagementComponent } from './project-management/project-management.component';
import { IssueManagementComponent } from './issue-management/issue-management.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { AuthGuard } from '../auth/auth.guard';  // ✅ Ensure AuthGuard is working

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent, // ✅ Wrap all pages inside Admin Layout
    canActivate: [AuthGuard], // ✅ Protect with AuthGuard
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'project-management', component: ProjectManagementComponent },
      { path: 'issue-management', component: IssueManagementComponent },
      { path: 'user-management', component: UserManagementComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' } // ✅ Default to dashboard
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
