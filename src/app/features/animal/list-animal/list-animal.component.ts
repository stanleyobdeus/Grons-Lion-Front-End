import { Component, inject, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalService } from 'mdb-angular-ui-kit/modal';
import { AnimalDetailComponent } from '../animal-detail/animal-detail.component';
import { AnimalDto } from '../animal.model';
import { AnimalService } from '../animal.service';

@Component({
  selector: 'app-list-animal',
  templateUrl: './list-animal.component.html',
  styleUrls: ['./list-animal.component.scss'],
  standalone: false,
})
export class ListAnimalComponent implements OnInit {
  private readonly animalService = inject(AnimalService);
  private readonly modalService = inject(MdbModalService);
  readonly translate = inject(TranslateService);

  animals: AnimalDto[] = [];
  isLoading = false;
  errorMessage: string | null = null;

  searchTerm = '';

  page = 0;
  pageSize = 5;
  totalElements = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 20, 50];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.animalService.getAnimals(this.page, this.pageSize).subscribe({
      next: (res) => {
        this.animals = res.content;
        this.totalElements = res.totalElements;
        this.totalPages = res.totalPages;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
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

  goToPage(p: number): void {
    if (p < 0 || p >= this.totalPages) return;
    this.page = p;
    this.load();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.page = 0;
    this.load();
  }

  get pages(): number[] {
    const delta = 2;
    const range: number[] = [];
    for (
      let i = Math.max(0, this.page - delta);
      i <= Math.min(this.totalPages - 1, this.page + delta);
      i++
    ) {
      range.push(i);
    }
    return range;
  }

  get filteredAnimals(): AnimalDto[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.animals;
    return this.animals.filter(a =>
      a.code?.toLowerCase().includes(term) ||
      a.typeAnimal?.toLowerCase().includes(term) ||
      a.sexe?.toLowerCase().includes(term) ||
      a.cageNom?.toLowerCase().includes(term)
    );
  }

  openDetail(animal: AnimalDto): void {
    this.modalService.open(AnimalDetailComponent, {
      modalClass: 'modal-dialog-centered modal-lg animal-detail-modal',
      data: { animal },
    });
  }

  getImageSrc(animal: AnimalDto): string | null {
    return animal.photoUrl || null;
  }
}
