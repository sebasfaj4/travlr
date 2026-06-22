import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  credentials = { email: '', password: '' };
  message = '';

  constructor(
    private authService: AuthenticationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onSubmit(): void {
    this.message = '';
    this.authService
      .login(this.credentials.email, this.credentials.password)
      .subscribe({
        next: (data) => {
          this.authService.saveToken(data.token);
          this.router.navigate(['/trips']);
        },
        error: () => {
          this.message = 'Login failed. Please check your email and password.';
          this.cdr.detectChanges();
        }
      });
  }
}
