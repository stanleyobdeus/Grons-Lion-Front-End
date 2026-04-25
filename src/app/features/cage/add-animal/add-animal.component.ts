import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';
import { AnimalService } from '../../animal/animal.service';

@Component({
  selector: 'app-add-animal',
  templateUrl: './add-animal.component.html',
  styleUrls: ['./add-animal.component.scss'],
  standalone: false,
})
export class AddAnimalComponent implements OnInit {
  cageId!: string;
  cageName!: string;

  private readonly fb            = inject(FormBuilder);
  private readonly animalService = inject(AnimalService);

  form!: FormGroup;
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  isSubmitting = false;
  errorMessage: string | null = null;

  sexeOptions = [
    { value: 'Male',   label: 'WORKER.SEX_MALE' },
    { value: 'Female', label: 'WORKER.SEX_FEMALE' },
  ];

  typeAnimalOptions = [
    'LAPIN', 'CHIEN', 'CHAT', 'SERPENT',
    'CANARD', 'CABRITTE', 'POULE', 'BOEUF',
  ];

  constructor(public modalRef: MdbModalRef<AddAnimalComponent>) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      code:              ['', [Validators.required, Validators.maxLength(50)]],
      typeAnimal:        ['', [Validators.required, Validators.maxLength(100)]],
      sexe:              ['', [Validators.required, Validators.maxLength(10)]],
      weight:            ['', [Validators.required, Validators.maxLength(50)]],
      height:            ['', [Validators.required, Validators.maxLength(50)]],
      age:               ['', [Validators.required, Validators.maxLength(50)]],
      color_eyes:        ['', [Validators.required, Validators.maxLength(50)]],
      color_body:        ['', [Validators.required, Validators.maxLength(50)]],
      ispregnant:        [false],
      date_of_birthday:  [''],
      id_parent_mother:  [''],
      id_parent_father:  [''],
      description:       ['', Validators.maxLength(500)],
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

    const v = this.form.value;
    const dto = {
      code:             v.code,
      typeAnimal:       v.typeAnimal,
      sexe:             v.sexe,
      weight:           v.weight != null ? String(v.weight) : '',
      height:           v.height != null ? String(v.height) : '',
      age:              v.age    != null ? String(v.age)    : '',
      color_eyes:       v.color_eyes,
      color_body:       v.color_body,
      ispregnant:       v.ispregnant,
      description:      v.description || undefined,
      date_of_birthday: v.date_of_birthday || undefined,
      id_parent_mother: v.id_parent_mother || undefined,
      id_parent_father: v.id_parent_father || undefined,
      id_cage:          this.cageId,
    };

    const formData = new FormData();
    formData.append('animalCreateDto', new Blob([JSON.stringify(dto)], { type: 'application/json' }));
    if (this.selectedFile) {
      formData.append('fileAnimal', this.selectedFile);
    }

    this.animalService.save(formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.modalRef.close({ success: true });
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err.status === 0) {
          this.errorMessage = 'COMMON.ERROR_SERVER';
        } else if (err.status === 401 || err.status === 403) {
          this.errorMessage = 'COMMON.ERROR_UNAUTHORIZED';
        } else {
          this.errorMessage = 'COMMON.ERROR_GENERIC';
        }
      },
    });
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c && c.invalid && c.touched);
  }
}
