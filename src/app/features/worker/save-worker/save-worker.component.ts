import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MdbStepperComponent } from 'mdb-angular-ui-kit/stepper';
import { WorkerService } from 'src/app/rbac/service/worker/worker.service';

@Component({
  selector: 'app-save-worker',
  templateUrl: './save-worker.component.html',
  styleUrls: ['./save-worker.component.scss'],
  standalone: false,
})
export class SaveWorkerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private workerService = inject(WorkerService);

  infoForm!: FormGroup;
  adresseForm!: FormGroup;

  activeStep = 0;
  isLastStep = false;
  isSubmitting = false;
  submitSuccess = false;
  submitError: string | null = null;

  photoPreview: string | ArrayBuffer | null = null;
  selectedPhoto: File | null = null;
  photoInvalid = false;

  currentYear = new Date().getFullYear();

  sexeOptions = [
    { value: 'Male', label: 'WORKER.SEX_MALE' },
    { value: 'Female', label: 'WORKER.SEX_FEMALE' },
    { value: 'Other', label: 'WORKER.SEX_OTHER' },
  ];

  countryOptions = [
    { code: 'HT', name: 'Haïti' },
    { code: 'CA', name: 'Canada' },
    { code: 'FR', name: 'France' },
    { code: 'US', name: 'États-Unis' },
  ];

  ngOnInit(): void {
    this.infoForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      sexe: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
      numeroIdentiteOnwer: ['', [Validators.required, Validators.maxLength(50)]],
    });

    this.adresseForm = this.fb.group({
      street: [''],
      city: [''],
      state: [''],
      country: [''],
      postal_code: [''],
    });
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedPhoto = input.files[0];
      this.photoInvalid = false;
      const reader = new FileReader();
      reader.onload = () => (this.photoPreview = reader.result);
      reader.readAsDataURL(this.selectedPhoto);
    }
  }

  onNextStep(stepper: MdbStepperComponent): void {
    const current = stepper.activeStepIndex;

    if (current === 0) {
      this.infoForm.markAllAsTouched();
      Object.values(this.infoForm.controls).forEach(c => c.markAsDirty());
      this.photoInvalid = !this.selectedPhoto;
      if (!this.infoForm.valid || this.photoInvalid) return;
    }

    if (current === 1) {
      this.adresseForm.markAllAsTouched();
    }

    stepper.next();
    this.activeStep = stepper.activeStepIndex;
    this.isLastStep = this.activeStep + 1 === stepper.steps.length;
  }

  onPreviousStep(stepper: MdbStepperComponent): void {
    stepper.previous();
    this.activeStep = stepper.activeStepIndex;
    this.isLastStep = false;
  }

  navigateToStep(stepper: MdbStepperComponent, targetIndex: number): void {
    const current = stepper.activeStepIndex;
    if (targetIndex === current) return;

    if (targetIndex < current) {
      for (let i = current; i > targetIndex; i--) stepper.previous();
      this.activeStep = stepper.activeStepIndex;
      this.isLastStep = false;
      return;
    }

    if (targetIndex === current + 1) this.onNextStep(stepper);
  }

  onSubmit(): void {
    if (!this.selectedPhoto) return;

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = null;

    const workerDto = {
      ...this.infoForm.value,
      adresse: this.adresseForm.value,
    };

    const formData = new FormData();
    formData.append('workerCreateDto', new Blob([JSON.stringify(workerDto)], { type: 'application/json' }));
    formData.append('fileWorker', this.selectedPhoto);

    this.workerService.save(formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = err?.error?.message || 'Une erreur est survenue. Veuillez réessayer.';
      },
    });
  }

  resetForm(): void {
    this.infoForm.reset();
    this.adresseForm.reset();
    this.photoPreview = null;
    this.selectedPhoto = null;
    this.photoInvalid = false;
    this.submitSuccess = false;
    this.submitError = null;
    this.activeStep = 0;
    this.isLastStep = false;
  }
}
