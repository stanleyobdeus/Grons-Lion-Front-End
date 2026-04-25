import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';
import { AnimalBreedingDto } from '../animal.model';
import { AnimalService } from '../animal.service';

@Component({
  selector: 'app-crossing',
  templateUrl: './crossing.component.html',
  styleUrls: ['./crossing.component.scss'],
  standalone: false,
})
export class CrossingComponent implements OnInit {
  private readonly animalService = inject(AnimalService);
  private readonly fb = inject(FormBuilder);

  form!: FormGroup;
  males: AnimalBreedingDto[] = [];
  females: AnimalBreedingDto[] = [];
  isLoading = false;
  errorMessage: string | null = null;
  showHearts = false;
  typeMismatch = false;
  isSubmitting = false;

  maleSearch = '';
  femaleSearch = '';
  showMaleDropdown = false;
  showFemaleDropdown = false;

  constructor(public modalRef: MdbModalRef<CrossingComponent>) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      maleId:   ['', Validators.required],
      femaleId: ['', Validators.required],
      nbrJourAvantDateAccouchement: [null, [Validators.required, Validators.min(1), Validators.max(365)]],
    });
    this.loadAnimals();
  }

  private loadAnimals(): void {
    this.isLoading = true;
    this.animalService.getAvailableAnimals().subscribe({
      next: (list) => {
        this.males = list.filter((a) => (a as any).sexe === 'Male');
        this.females = list.filter((a) => (a as any).sexe === 'Female');
        if (this.males.length === 0) this.males = list;
        if (this.females.length === 0) this.females = list;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage =
          err.status === 0 ? 'COMMON.ERROR_SERVER' : 'COMMON.ERROR_GENERIC';
      },
    });
  }

  doCrossing(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.showHearts = false;
    this.typeMismatch = false;
    this.errorMessage = null;

    if (this.selectedMale?.typeAnimal !== this.selectedFemale?.typeAnimal) {
      this.typeMismatch = true;
      return;
    }

    const { maleId, femaleId, nbrJourAvantDateAccouchement } = this.form.value;
    this.isSubmitting = true;

    this.animalService.coupling(maleId, femaleId, nbrJourAvantDateAccouchement).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showHearts = true;
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err.status === 0
          ? 'COMMON.ERROR_SERVER'
          : err.status === 401 || err.status === 403
            ? 'COMMON.ERROR_UNAUTHORIZED'
            : 'COMMON.ERROR_GENERIC';
      },
    });
  }

  resetCrossing(): void {
    this.typeMismatch = false;
    this.showHearts = false;
  }

  get selectedMale(): AnimalBreedingDto | undefined {
    return this.males.find((m) => m.id === this.form.value.maleId);
  }

  get selectedFemale(): AnimalBreedingDto | undefined {
    return this.females.find((f) => f.id === this.form.value.femaleId);
  }

  get filteredMales(): AnimalBreedingDto[] {
    const q = this.maleSearch.toLowerCase();
    return q
      ? this.males.filter(m => m.code.toLowerCase().includes(q) || m.typeAnimal.toLowerCase().includes(q))
      : this.males;
  }

  get filteredFemales(): AnimalBreedingDto[] {
    const q = this.femaleSearch.toLowerCase();
    return q
      ? this.females.filter(f => f.code.toLowerCase().includes(q) || f.typeAnimal.toLowerCase().includes(q))
      : this.females;
  }

  private animalLabel(a: AnimalBreedingDto): string {
    return `${a.code} — ${a.typeAnimal} (${a.sexe})`;
  }

  onMaleFocus(): void {
    this.maleSearch = '';
    this.showMaleDropdown = true;
  }

  onMaleBlur(): void {
    setTimeout(() => {
      this.showMaleDropdown = false;
      this.maleSearch = this.selectedMale ? this.animalLabel(this.selectedMale) : '';
      this.form.get('maleId')!.markAsTouched();
    }, 200);
  }

  selectMale(animal: AnimalBreedingDto): void {
    this.form.get('maleId')!.setValue(animal.id);
    this.maleSearch = this.animalLabel(animal);
    this.showMaleDropdown = false;
  }

  clearMale(): void {
    this.form.get('maleId')!.setValue('');
    this.maleSearch = '';
  }

  onFemaleFocus(): void {
    this.femaleSearch = '';
    this.showFemaleDropdown = true;
  }

  onFemaleBlur(): void {
    setTimeout(() => {
      this.showFemaleDropdown = false;
      this.femaleSearch = this.selectedFemale ? this.animalLabel(this.selectedFemale) : '';
      this.form.get('femaleId')!.markAsTouched();
    }, 200);
  }

  selectFemale(animal: AnimalBreedingDto): void {
    this.form.get('femaleId')!.setValue(animal.id);
    this.femaleSearch = this.animalLabel(animal);
    this.showFemaleDropdown = false;
  }

  clearFemale(): void {
    this.form.get('femaleId')!.setValue('');
    this.femaleSearch = '';
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c && c.invalid && c.touched);
  }
}
