import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalService } from 'mdb-angular-ui-kit/modal';
import { WorkerService } from 'src/app/rbac/service/worker/worker.service';
import { DialogComponent } from 'src/app/shared/composants/dialog/dialog.component';
import { WorkerDto } from 'src/app/shared/models/worker/worker.model';

@Component({
  selector: 'app-list-worker',
  templateUrl: './list-worker.component.html',
  styleUrls: ['./list-worker.component.scss'],
  standalone: false,
})
export class ListWorkerComponent implements OnInit {
  private workerService = inject(WorkerService);
  private modalService = inject(MdbModalService);
  private translate = inject(TranslateService);

  dataSource: WorkerDto[] = [];

  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 20, 50];

  isLoading = false;
  searchTerm = '';
  errorMessage: string | null = null;

  selectedWorker: WorkerDto | null = null;

  headers = [
    { label: 'WORKER.PHOTO',     field: 'photo' },
    { label: 'WORKER.FIRST_NAME', field: 'firstName' },
    { label: 'WORKER.LAST_NAME',  field: 'lastName' },
    { label: 'WORKER.USERNAME',   field: 'username' },
    { label: 'WORKER.EMAIL',      field: 'email' },
    { label: 'WORKER.PHONE',      field: 'phone' },
    { label: 'WORKER.SEX',        field: 'sexe' },
    { label: 'WORKER.ID_NUMBER',  field: 'numeroIdentiteOnwer' },
    { label: 'COMMON.ACTIONS',    field: 'actions' },
  ];

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.workerService.getWorkersPaginated(this.currentPage, this.pageSize).subscribe({
      next: (page) => {
        this.dataSource = page.content ?? [];
        this.totalElements = page.totalElements ?? 0;
        this.totalPages = page.totalPages ?? 0;
        this.isLoading = false;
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

  openDetailModal(template: TemplateRef<any>, worker: WorkerDto): void {
    this.selectedWorker = worker;
    const ref = this.modalService.open(DialogComponent, {
      modalClass: 'modal-dialog-centered modal-lg',
    });
    ref.component.title = this.translate.instant('WORKER.DETAIL_TITLE');
    ref.component.content = template;
    ref.component.showBodyIcon = false;
    ref.component.cancel.subscribe(() => {});
    ref.component.save.subscribe(() => {});
  }

  openDeleteModal(template: TemplateRef<any>, worker: WorkerDto): void {
    this.selectedWorker = worker;
    const ref = this.modalService.open(DialogComponent, {
      modalClass: 'modal-dialog-centered',
    });
    ref.component.title = this.translate.instant('COMMON.CONFIRM_DELETE');
    ref.component.content = template;
    ref.component.showBodyIcon = false;
    ref.component.save.subscribe(() => this.confirmDelete());
    ref.component.cancel.subscribe(() => {});
  }

  private confirmDelete(): void {
    if (!this.selectedWorker?.id) return;
    this.workerService.deleteWorker(this.selectedWorker.id).subscribe({
      next: () => this.loadPage(),
      error: (err) => console.error('Erreur suppression', err),
    });
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.loadPage();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 0;
    this.loadPage();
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

  getImageSrc(worker: WorkerDto): string | null {
    const img = worker.imageWorker?.image;
    if (!img || typeof img !== 'string') return null;
    const mime = worker.imageWorker?.contentype || 'image/png';
    return `data:${mime};base64,${img}`;
  }

  getAddress(worker: WorkerDto): string {
    if (!worker.adresse) return '—';
    const a = worker.adresse;
    return [a.street, a.city, a.country].filter(Boolean).join(', ') || '—';
  }

  getSexeLabel(sexe?: string): string {
    switch (sexe) {
      case 'Male':   return 'WORKER.SEX_MALE';
      case 'Female': return 'WORKER.SEX_FEMALE';
      case 'Other':  return 'WORKER.SEX_OTHER';
      default:       return sexe || '—';
    }
  }
}
