import { Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RegistrationFamerService } from 'src/app/rbac/service/famer/registration-famer.service';

const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
};

@Component({
  selector: 'app-create-account',
  templateUrl: './create-account.component.html',
  styleUrls: ['./create-account.component.scss'],
  standalone: false,
})
export class CreateAccountComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(RegistrationFamerService);

  token = '';
  isSubmitting = false;
  hasSubmitted = false;
  submitSuccess: string | null = null;
  submitError: string | null = null;
  showPassword = false;
  showConfirm = false;
  photoFile: File | null = null;
  photoPreview: string | null = null;

  form = new FormGroup(
    {
      username: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      confirmPassword: new FormControl('', [Validators.required]),
      firstName: new FormControl('', [Validators.required, Validators.maxLength(100)]),
      lastName: new FormControl('', [Validators.required, Validators.maxLength(100)]),
      numeroIdentiteOnwer: new FormControl('', [Validators.required, Validators.maxLength(50)]),
      sexe: new FormControl('', [Validators.required]),
      phone: new FormControl('', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]),
      adresse: new FormGroup({
        street: new FormControl(''),
        city: new FormControl(''),
        state: new FormControl(''),
        country: new FormControl(''),
        postal_code: new FormControl(''),
      }),
    },
    { validators: passwordMatchValidator }
  );

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';
  }

  get f() { return this.form.controls; }
  get passwordMismatch(): boolean {
    return this.form.hasError('passwordMismatch') && (this.f['confirmPassword'].dirty || this.f['confirmPassword'].touched);
  }

  onPhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.photoFile = file;
    const reader = new FileReader();
    reader.onload = () => { this.photoPreview = reader.result as string; };
    reader.readAsDataURL(file);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.token) return;

    const v = this.form.value;
    const dto = {
      token: this.token,
      username: v.username!,
      email: v.email!,
      password: v.password!,
      firstName: v.firstName!,
      lastName: v.lastName!,
      numeroIdentiteOnwer: v.numeroIdentiteOnwer!,
      sexe: v.sexe!,
      phone: v.phone!,
      adresse: v.adresse
        ? {
            street: v.adresse.street ?? '',
            city: v.adresse.city ?? '',
            state: v.adresse.state ?? '',
            country: v.adresse.country ?? '',
            postal_code: v.adresse.postal_code ?? '',
          }
        : null,
    };

    const formData = new FormData();
    formData.append('owner', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (this.photoFile) {
      formData.append('fileOwner', this.photoFile);
    }

    this.isSubmitting = true;
    this.hasSubmitted = true;
    this.submitError = null;
    this.submitSuccess = null;

    this.service.createOwnerAccount(formData).subscribe({
      next: (msg) => {
        this.isSubmitting = false;
        this.submitSuccess = msg || 'Compte créé avec succès !';
        setTimeout(() => this.router.navigate(['/']), 3000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError =
          err.error?.message ??
          err.error ??
          `Erreur ${err.status} : une erreur est survenue. Veuillez réessayer.`;
      },
    });
  }
}
