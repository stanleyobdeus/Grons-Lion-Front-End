import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MdbStepperComponent } from 'mdb-angular-ui-kit/stepper';
import { Observable } from 'rxjs';
import { RegistrationFamerService } from 'src/app/rbac/service/famer/registration-famer.service';
import { FarmFormBuilder } from 'src/app/shared/models/famer/farm-form.model';
import { RegistrationFamerFormDataBuilder } from 'src/app/shared/models/famer/registration-famer-form-data.builder';

@Component({
  selector: 'app-save-famer',
  templateUrl: './save-famer.component.html',
  styleUrls: ['./save-famer.component.scss'],
  standalone: false,
})
export class SaveFamerComponent implements OnInit {
  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  ownerForm!: FormGroup;
  selectedValue = '4';
  currentYear = new Date().getFullYear();

  value = ``;

  ownerImagePreview: string | ArrayBuffer | null = null;

  selectedFile: File[] | null = null;

  selectedFilee: File | null = null;

  fileInvalid: boolean = false;

  isLastStep: boolean = false;
  activeStep: number = 0;

  hasReadTerms: boolean = false;
  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: string | null = null;

  options = [
    { value: '1', label: 'Lapin' },
    { value: '2', label: 'Cabrit' },
    { value: '3', label: 'Lion' },
    { value: '4', label: 'Poul' },
    { value: '5', label: 'Boeuf' },
    { value: '6', label: 'Canard' },
    { value: '7', label: 'Seven' },
    { value: '8', label: 'Eigth' },
  ];

  countryOptions = [
    { code: 'CA', name: 'Canada' },
    { code: 'FR', name: 'France' },
    { code: 'US', name: 'États-Unis' },
  ];
  @ViewChild('container', { static: true }) container!: ElementRef;

  scrollPercentage$: Observable<number> | null = null;

  constructor(private famerService: RegistrationFamerService) {
    this.isLastStep = false;
  }

  ngOnInit(): void {
    this.firstFormGroup = FarmFormBuilder.buildFirstFormGroup();
    this.secondFormGroup = FarmFormBuilder.buildSecondFormGroup();
    this.ownerForm = FarmFormBuilder.buildOwnerFormGroup();
    this.isLastStep = false;
  }

  onOwnerImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.ownerForm.patchValue({ ownerImage: file });

      const reader = new FileReader();
      reader.onload = () => {
        this.ownerImagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onNextStep(stepper: MdbStepperComponent): void {
    const current = stepper.activeStepIndex;

    if (current === 0) {
      this.markAllTouched(this.firstFormGroup);
      this.fileInvalid = !this.selectedFilee;
      if (!this.firstFormGroup.valid || this.fileInvalid) {
        const el = document.getElementById('file-upload-container');
        if (el && this.fileInvalid) {
          el.classList.add('shake');
          setTimeout(() => el.classList.remove('shake'), 500);
        }
        return;
      }
    }

    if (current === 1) {
      this.markAllTouched(this.secondFormGroup);
      if (!this.secondFormGroup.valid) return;
    }

    stepper.next();
    this.activeStep = stepper.activeStepIndex;
    this.isLastStep = this.activeStep + 1 === stepper.steps.length;
  }

  private markAllTouched(group: FormGroup): void {
    group.markAllAsTouched();
    Object.values(group.controls).forEach((c) => c.markAsDirty());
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
      for (let i = current; i > targetIndex; i--) {
        stepper.previous();
      }
      this.activeStep = stepper.activeStepIndex;
      this.isLastStep = false;
      return;
    }

    if (targetIndex === current + 1) {
      this.onNextStep(stepper);
    }
  }

  onFileSelected(file: File | null) {
    this.selectedFilee = file;
  }

  onSubmit(): void {
    if (!this.selectedFilee) return;

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = null;

    const formData = RegistrationFamerFormDataBuilder.build(
      this.firstFormGroup,
      this.secondFormGroup,
      this.selectedFilee
    );

    this.famerService.registerFamer(formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError =
          err?.error?.message || "Une erreur est survenue. Veuillez reessayer.";
      },
    });
  }

  onScroll(element: HTMLElement): void {
    const scrollPosition = element.scrollTop + element.clientHeight;
    const maxScroll = element.scrollHeight;
    if (scrollPosition >= maxScroll) {
      this.hasReadTerms = true;
    }
  }
}
