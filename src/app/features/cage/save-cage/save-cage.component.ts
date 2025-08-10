import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';
import { CageService } from '../cage.service';

@Component({
  selector: 'app-save-cage',
  templateUrl: './save-cage.component.html',
  styleUrls: ['./save-cage.component.scss'],
  standalone: false,
})
export class SaveCageComponent implements OnInit {
  private readonly fb          = inject(FormBuilder);
  private readonly cageService = inject(CageService);
  private readonly translate   = inject(TranslateService);

  form!: FormGroup;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  isSubmitting = false;
  errorMessage: string | null = null;

  constructor(public modalRef: MdbModalRef<SaveCageComponent>) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nom:         ['', [Validators.required, Validators.maxLength(100)]],
      capacity:    [null, [Validators.required, Validators.min(1)]],
      description: [''],
    });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result as string);
    reader.readAsDataURL(file);
  }

  clearImage(): void {
    this.selectedFile = null;
    this.previewUrl   = null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    this.errorMessage = null;
    const dto = {
      nom:         this.form.value.nom.trim(),
      capacity:    +this.form.value.capacity,
      description: this.form.value.description?.trim() || undefined,
    };
    this.cageService.save(dto, this.selectedFile ?? undefined).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.modalRef.close({ success: true });
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.status === 0) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_SERVER');
        } else if (err.status === 403) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_FORBIDDEN');
        } else {
          this.errorMessage = this.translate.instant('COMMON.ERROR_GENERIC');
        }
      },
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c && c.invalid && c.touched);
  }
}
