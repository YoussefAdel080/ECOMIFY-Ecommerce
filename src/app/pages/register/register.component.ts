import { NgClass, NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormControlOptions,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService, IRegisterData } from '../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { ToastingService } from '../../shared/services/toasting.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgStyle, NgClass, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private toast = inject(ToastingService);
  private auth = inject(AuthService);
  private router = inject(Router);

  requestError = '';
  registerForm = new FormGroup(
    {
      name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&-_])[A-Za-z\d$@$!%*?&]/
        ),
      ]),
      rePassword: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&-_])[A-Za-z\d$@$!%*?&]/
        ),
      ]),
      phone: new FormControl('', [
        (Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)),
      ]),
    },
    { validators: [this.passwordMatchValidator] } as FormControlOptions
  );

  passwordMatchValidator(group: FormGroup) {
    return group.get('password')?.value === group.get('rePassword')?.value
      ? null
      : { passwordMismatch: true };
  }

  onRegister() {
    this.auth.register(this.registerForm.value as IRegisterData).subscribe({
      next: (res) => {
        this.toast.success(
          'Welcome aboard! Your account has been created successfully.',
          'Registration Successful!'
        );
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.toast.error(err.error.message, 'OOPS..!');
        this.requestError = err.error.message;
      },
    });
  }
}
