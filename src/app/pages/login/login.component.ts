import { Component, inject } from '@angular/core';
import { AuthService, ILoginData } from '../../core/services/auth.service';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass, NgStyle } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ToastingService } from '../../shared/services/toasting.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, NgStyle, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private toastingService = inject(ToastingService);
  private auth = inject(AuthService);
  private router = inject(Router);

  requestError = '';
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&_-])[A-Za-z\d$@$!%*?&]/
      ),
    ]),
  });

  onLogin() {
    this.auth.login(this.loginForm.value as ILoginData).subscribe({
      next: (res) => {
        localStorage.setItem('_token', res.token);
        this.auth.setUserData();
        this.toastingService.success(
          'You’re logged in and ready to explore.',
          'Good to See You!'
        );
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.toastingService.error(err.error.message, 'OOPS..!');
        this.requestError = err.error.message;
      },
    });
  }
}
