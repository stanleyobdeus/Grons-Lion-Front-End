import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MdbModalService } from 'mdb-angular-ui-kit/modal';
import { DialogComponent } from 'src/app/shared/composants/dialog/dialog.component';
import { UserManagementDto } from './user-management.model';
import { UserManagementService } from './user-management.service';

@Component({
  selector: 'app-gestion-utilisateur',
  templateUrl: './gestion-utilisateur.component.html',
  styleUrls: ['./gestion-utilisateur.component.scss'],
  standalone: false,
})
export class GestionUtilisateurComponent implements OnInit {
  private readonly userService = inject(UserManagementService);
  private readonly modalService = inject(MdbModalService);
  private readonly translate = inject(TranslateService);

  dataSource: UserManagementDto[] = [];
  selectedUser: UserManagementDto | null = null;

  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 20, 50];

  isLoading = false;
  errorMessage: string | null = null;

  headers = [
    { label: 'WORKER.PHOTO', field: 'photo' },
    { label: 'WORKER.FIRST_NAME', field: 'firstName' },
    { label: 'WORKER.LAST_NAME', field: 'lastName' },
    { label: 'WORKER.USERNAME', field: 'username' },
    { label: 'WORKER.EMAIL', field: 'email' },
    { label: 'WORKER.PHONE', field: 'phone' },
    { label: 'WORKER.SEX', field: 'sexe' },
    { label: 'NAV.FARM', field: 'famerName' },
    { label: 'PROFILE.ACTIVE', field: 'active' },
    { label: 'COMMON.ACTIONS', field: 'actions' },
  ];

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.userService.getUsers(this.currentPage, this.pageSize).subscribe({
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
          this.errorMessage = this.translate.instant(
            'COMMON.ERROR_UNAUTHORIZED',
          );
        } else if (err.status === 403) {
          this.errorMessage = this.translate.instant('COMMON.ERROR_FORBIDDEN');
        } else {
          this.errorMessage = this.translate.instant('COMMON.ERROR_GENERIC');
        }
      },
    });
  }

  openDetailModal(template: TemplateRef<any>, user: UserManagementDto): void {
    this.selectedUser = user;
    const ref = this.modalService.open(DialogComponent, {
      modalClass: 'modal-dialog-centered modal-lg',
    });
    ref.component.title = this.translate.instant('WORKER.DETAIL_TITLE');
    ref.component.content = template;
    ref.component.showBodyIcon = false;
    ref.component.cancel.subscribe(() => {});
    ref.component.save.subscribe(() => {});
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

  getImageSrc(user: UserManagementDto): string | null {
    const img = user.photo?.image;
    if (!img || typeof img !== 'string') return null;
    const mime = user.photo?.contentype || 'image/png';
    return `data:${mime};base64,${img}`;
  }

  getSexeLabel(sexe?: string): string {
    switch (sexe) {
      case 'Male':
        return 'WORKER.SEX_MALE';
      case 'Female':
        return 'WORKER.SEX_FEMALE';
      case 'Other':
        return 'WORKER.SEX_OTHER';
      default:
        return sexe || '—';
    }
  }

  getInitials(user: UserManagementDto): string {
    const f = (user.firstName?.[0] || '').toUpperCase();
    const l = (user.lastName?.[0] || '').toUpperCase();
    return f + l || (user.username?.[0] || '?').toUpperCase();
  }
}
