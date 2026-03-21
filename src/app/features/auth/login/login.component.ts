import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.token);
        this.router.navigate(['/projects']);
      },
      error: (err: unknown) => {
        const e = err as { status?: number; error?: { message?: string }; message?: string };
        let msg = 'Invalid credentials';
        if (e?.error && typeof e.error === 'object' && e.error.message) {
          msg = e.error.message;
        } else if (e?.status === 0) {
          msg =
            'Cannot reach API. Start the backend (port 5000) and check http://localhost:5000.';
        } else if (e?.message) {
          msg = e.message;
        }
        alert(msg);
      }
    });
  }
}