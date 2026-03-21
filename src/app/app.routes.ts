import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

    { path: '', redirectTo: 'login', pathMatch: 'full' },
  
    {
      path: 'login',
      loadComponent: () =>
        import('./features/auth/login/login.component')
          .then(m => m.LoginComponent)
    },
  
    {
      path: 'register',
      loadComponent: () =>
        import('./features/auth/register/register.component')
          .then(m => m.RegisterComponent)
    },
  
    {
      path: '',
      canActivate: [authGuard],
      loadComponent: () =>
        import('./layout/main-layout/main-layout.component')
          .then(m => m.MainLayoutComponent),
      children: [
        {
          path: 'projects',
          loadComponent: () =>
            import('./features/projects/project-list/project-list.component')
              .then(m => m.ProjectListComponent)
        },
        {
            path: 'projects/:id/tasks',
            loadComponent: () =>
              import('./features/tasks/task-list/task-list.component')
                .then(m => m.TaskListComponent)
          }
      ]
    }
  ];