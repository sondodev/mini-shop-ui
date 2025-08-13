import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  auth = inject(AuthService);
  formBuilder = inject(FormBuilder);
  router = inject(Router);
  busy = signal(false);
  error = signal('');
  

  form = this.formBuilder.group(
    {
      email: ['admin@demo.com', [Validators.required, Validators.email]],
      password: ['Admin123!', Validators.required]
    }
  );

  async submit() {
    if (this.form.invalid) return;
    this.error.set('');
    this.busy.set(true);
    try {
      const values = this.form.value;
      await this.auth.login(values.email as string, values.password as string);
      this.router.navigateByUrl('/');
    }
    catch {
      this.error.set('Login failed. Please try again.');
    } finally {
      this.busy.set(false);
    }
  }
}
