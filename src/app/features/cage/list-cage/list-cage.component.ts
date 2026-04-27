import { Component, inject, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalService } from 'mdb-angular-ui-kit/modal';
import { MdbNotificationService } from 'mdb-angular-ui-kit/notification';
import { AddAnimalComponent } from '../add-animal/add-animal.component';
import { AnimalToastComponent } from '../animal-toast/animal-toast.component';
import { CageDto } from '../cage.model';
import { CageService } from '../cage.service';
import { SaveCageComponent } from '../save-cage/save-cage.component';

@Component({
  selector: 'app-list-cage',
  templateUrl: './list-cage.component.html',
  styleUrls: ['./list-cage.component.scss'],
  standalone: false,
})
export class ListCageComponent implements OnInit {
  private readonly cageService        = inject(CageService);
  private readonly modalService       = inject(MdbModalService);
  private readonly notificationService = inject(MdbNotificationService);
  private readonly translate          = inject(TranslateService);

  dataSource: CageDto[] = [];
  searchTerm = '';

  currentPage     = 0;
  pageSize        = 10;
  totalElements   = 0;
  totalPages      = 0;
  pageSizeOptions = [5, 10, 20, 50];

  isLoading    = false;
  errorMessage: string | null = null;

  headers = [
    { label: 'CAGE.PHOTO',        field: 'image' },
    { label: 'CAGE.NAME',         field: 'nom' },
    { label: 'CAGE.CODE',         field: 'code' },
    { label: 'CAGE.CAPACITY',     field: 'capacity' },
    { label: 'CAGE.ANIMALS_COUNT',field: 'animalsCount' },
    { label: 'NAV.FARM',          field: 'famerName' },
    { label: 'CAGE.DESCRIPTION',  field: 'description' },
    { label: 'COMMON.ACTIONS',    field: 'actions' },
  ];

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.cageService.getCages(this.currentPage, this.pageSize).subscribe({
      next: (page) => {
        this.dataSource    = page.content      ?? [];
        this.totalElements = page.totalElements ?? 0;
        this.totalPages    = page.totalPages    ?? 0;
        this.isLoading     = false;
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 0) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_SERVER');
        } else if (err.status === 401) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_UNAUTHORIZED');
        } else if (err.status === 403) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_FORBIDDEN');
        } else {
          this.errorMessage = this.translate.instant('COMMON.ERROR_GENERIC');
        }
      },
    });
  }

  openAddModal(): void {
    const ref = this.modalService.open(SaveCageComponent, {
      modalClass: 'modal-dialog-centered modal-md cage-modal',
    });
    ref.onClose.subscribe((result: any) => {
      if (result?.success) {
        this.currentPage = 0;
        this.loadPage();
      }
    });
  }

  openAddAnimalModal(cage: CageDto, event: Event): void {
    event.stopPropagation();
    const ref = this.modalService.open(AddAnimalComponent, {
      modalClass: 'modal-dialog-centered modal-lg animal-modal',
      data: { cageId: cage.id, cageName: cage.nom },
    });
    ref.onClose.subscribe((result: any) => {
      if (result?.success) {
        this.loadPage();
        this.notificationService.open(AnimalToastComponent, {
          data: { cageName: cage.nom },
          stacking: true,
          position: 'top-right',
          delay: 3000,
        });
      }
    });
  }

  getImageSrc(cage: CageDto): string | null {
    const img = cage.image?.image;
    if (!img || typeof img !== 'string') return null;
    const mime = cage.image?.contentype || 'image/png';
    return `data:${mime};base64,${img}`;
  }

  getFillPct(cage: CageDto): number {
    if (!cage.capacity) return 0;
    return Math.min(100, Math.round((cage.animalsCount / cage.capacity) * 100));
  }

  getFillClass(pct: number): string {
    if (pct >= 90) return 'fill-danger';
    if (pct >= 60) return 'fill-warning';
    return 'fill-ok';
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.loadPage();
  }

  onPageSizeChange(size: number): void {
    this.pageSize    = size;
    this.currentPage = 0;
    this.loadPage();
  }

  get filteredCages(): CageDto[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.dataSource;
    return this.dataSource.filter(c =>
      c.nom?.toLowerCase().includes(term) ||
      c.code?.toLowerCase().includes(term) ||
      c.famerName?.toLowerCase().includes(term) ||
      c.description?.toLowerCase().includes(term)
    );
  }

  get pages(): number[] {
    const delta = 2;
    const range: number[] = [];
    for (
      let i = Math.max(0, this.currentPage - delta);
      i <= Math.min(this.totalPages - 1, this.currentPage + delta);
      i++
    ) {
      range.push(i);
    }
    return range;
  }
}
