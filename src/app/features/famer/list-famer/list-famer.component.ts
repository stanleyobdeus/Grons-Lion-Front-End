import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalRef, MdbModalService } from 'mdb-angular-ui-kit/modal';
import { RegistrationFamerService } from 'src/app/rbac/service/famer/registration-famer.service';
import { DialogComponent } from 'src/app/shared/composants/dialog/dialog.component';
import { RegistrationFamerDto } from 'src/app/shared/models/famer/registration-famer.model';

@Component({
  selector: 'app-list-famer',
  templateUrl: './list-famer.component.html',
  styleUrls: ['./list-famer.component.scss'],
  standalone: false,
})
export class ListFamerComponent implements OnInit {
  private registrationFamerService = inject(RegistrationFamerService);
  private modalService = inject(MdbModalService);
  private router = inject(Router);
  private translate = inject(TranslateService);

  dataSource: RegistrationFamerDto[] = [];
  modalRef: MdbModalRef<DialogComponent> | null = null;

  // Pagination
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 20, 50];

  // Tri
  sortBy = 'id';
  direction: 'ASC' | 'DESC' = 'ASC';

  // États
  isLoading = false;
  searchTerm = '';
  errorMessage: string | null = null;

  headers = [
    { label: 'FARM.NAME', field: 'famerName', sortable: false },
    { label: 'FARM.TYPE', field: 'typeFarmer', sortable: false },
    { label: 'FARM.ADDRESS', field: 'addressFamer', sortable: false },
    { label: 'FARM.PHONE', field: 'famerTelephone', sortable: false },
    { label: 'FARM.EMAIL', field: 'famerEmail', sortable: false },
    { label: 'FARM.STATUS', field: 'status', sortable: false },
    { label: 'FARM.VALIDATED_BY', field: 'validerBy', sortable: false },
    { label: 'COMMON.ACTIONS', field: 'actions', sortable: false },
  ];

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.registrationFamerService
      .getAllRegistrationFamerPaginated(this.currentPage, this.pageSize)
      .subscribe({
        next: (page) => {
          console.log('Response API:', page);
          this.dataSource = page.content ?? [];
          this.totalElements = page.totalElements ?? 0;
          this.totalPages = page.totalPages ?? 0;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Status HTTP :', err.status);
          console.error('Détail erreur :', err.error);
          console.error('Message :', err.message);
          this.isLoading = false;
          if (err.status === 0) {
            this.errorMessage = this.translate.instant('COMMON.ERROR_SERVER');
          } else if (err.status === 401) {
            this.errorMessage = this.translate.instant(
              'COMMON.ERROR_UNAUTHORIZED',
            );
          } else if (err.status === 403) {
            this.errorMessage = this.translate.instant(
              'COMMON.ERROR_FORBIDDEN',
            );
          } else {
            this.errorMessage = this.translate.instant('COMMON.ERROR_GENERIC');
          }
        },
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

  sortColumn(field: string): void {
    if (this.sortBy === field) {
      this.direction = this.direction === 'ASC' ? 'DESC' : 'ASC';
    } else {
      this.sortBy = field;
      this.direction = 'ASC';
    }
    this.currentPage = 0;
    this.loadPage();
  }

  get pages(): number[] {
    const total = this.totalPages;
    const current = this.currentPage;
    const delta = 2;
    const range: number[] = [];

    for (
      let i = Math.max(0, current - delta);
      i <= Math.min(total - 1, current + delta);
      i++
    ) {
      range.push(i);
    }
    return range;
  }

  getAddress(famer: RegistrationFamerDto): string {
    if (!famer.addressFamer) return '-';
    const a = famer.addressFamer;
    return [a.street, a.city, a.country].filter(Boolean).join(', ');
  }

  getStatusClass(status?: string): string {
    switch (status) {
      case 'VALIDER':
        return 'badge-success';
      case 'EN_ATTENTE':
        return 'badge-warning';
      case 'REJETER':
        return 'badge-danger';
      default:
        return 'badge-secondary';
    }
  }

  onRowClick(famer: RegistrationFamerDto, event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    // this.router.navigate(['account', 'create-user', famer.id]);
  }

  openValidationModal(template: TemplateRef<any>, id: any): void {
    const modalRef = this.modalService.open(DialogComponent, {
      modalClass: 'modal-dialog-centered',
    });
    modalRef.component.title = 'Confirmation';
    modalRef.component.icon = 'fa-shield-alt';
    modalRef.component.content = template;
    modalRef.component.save.subscribe(() =>
      this.validationFamer(id, 'VALIDER'),
    );
    modalRef.component.cancel.subscribe(() =>
      this.validationFamer(id, 'NON_VALIDER'),
    );
  }

  private validationFamer(id: any, status: string): void {
    this.registrationFamerService
      .valideRegistrationFamer(id, status)
      .subscribe({
        next: () => this.loadPage(),
        error: (err) => console.error('Erreur validation', err),
      });
  }
}
