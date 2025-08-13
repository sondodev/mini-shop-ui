import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsService } from '../../core/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-product-form.component.html',
  styleUrl: './admin-product-form.component.scss'
})
export class AdminProductFormComponent {
  formBuilder = inject(FormBuilder);
  busy = signal(false);
  psv = inject(ProductsService);
  router = inject(Router);

  form = this.formBuilder.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]]
  });

  async submit() {
    if (this.form.invalid) return;
    this.busy.set(true);

    try {
      const values = this.form.value;
      await this.psv.create(values as { name: string; price: number; stock: number });
      await this.psv.load();
      this.router.navigateByUrl('/');
    }
    finally{
      this.busy.set(false);
    }
  }
}
