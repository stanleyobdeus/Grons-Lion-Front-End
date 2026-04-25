import { Component, inject, OnInit } from '@angular/core';
import { CouplingDto } from '../coupling.model';
import { CouplingService } from '../coupling.service';

@Component({
  selector: 'app-list-coupling',
  templateUrl: './list-coupling.component.html',
  styleUrls: ['./list-coupling.component.scss'],
  standalone: false,
})
export class ListCouplingComponent implements OnInit {
  private readonly couplingService = inject(CouplingService);

  couplings: CouplingDto[] = [];
  isLoading = false;
  errorMessage: string | null = null;

  page = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 20, 50];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.couplingService.getCouplings(this.page, this.pageSize).subscribe({
      next: (res) => {
        this.couplings = res.content;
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

  formatDate(dateStr: string | undefined): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString();
  }
}
