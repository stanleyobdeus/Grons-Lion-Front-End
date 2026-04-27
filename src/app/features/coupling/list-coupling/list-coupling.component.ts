import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccouchementRequest, CouplingDto } from '../coupling.model';
import { CouplingService } from '../coupling.service';

@Component({
  selector: 'app-list-coupling',
  templateUrl: './list-coupling.component.html',
  styleUrls: ['./list-coupling.component.scss'],
  standalone: false,
})
export class ListCouplingComponent implements OnInit {
  private readonly couplingService = inject(CouplingService);
  private readonly fb = inject(FormBuilder);

  couplings: CouplingDto[] = [];
  isLoading = false;
  errorMessage: string | null = null;

  // ── Search ───────────────────────────────────────────────────
  searchTerm = '';

  // ── Note popup ───────────────────────────────────────────────
  selectedNote = '';
  notePopupOpen = false;

  // ── Accouchement popup ───────────────────────────────────────
  selectedCoupling: CouplingDto | null = null;
  accouchementPopupOpen = false;
  accouchementSubmitting = false;
  accouchementError: string | null = null;
  accouchementSuccess = false;

  accouchementForm: FormGroup = this.fb.group({
    dateAccouchement:   ['', Validators.required],
    nombreBebeVivants:  [0, [Validators.required, Validators.min(0)]],
    nombreBebeMorts:    [0, [Validators.required, Validators.min(0)]],
    noteAccouchement:   [''],
  });

  // ── Pagination ───────────────────────────────────────────────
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
        if (err.status === 0) this.errorMessage = 'COMMON.ERROR_SERVER';
        else if (err.status === 401 || err.status === 403) this.errorMessage = 'COMMON.ERROR_UNAUTHORIZED';
        else this.errorMessage = 'COMMON.ERROR_GENERIC';
      },
    });
  }

  // ── Note popup ───────────────────────────────────────────────
  openNote(note: string): void {
    this.selectedNote = note;
    this.notePopupOpen = true;
  }

  closeNote(): void { this.notePopupOpen = false; }

  // ── Accouchement popup ───────────────────────────────────────
  openAccouchement(c: CouplingDto, event: Event): void {
    event.stopPropagation();
    this.selectedCoupling = c;
    this.accouchementError = null;
    this.accouchementSuccess = false;
    const today = new Date().toISOString().split('T')[0];
    this.accouchementForm.reset({
      dateAccouchement:  today,
      nombreBebeVivants: 0,
      nombreBebeMorts:   0,
      noteAccouchement:  '',
    });
    this.accouchementPopupOpen = true;
  }

  closeAccouchement(): void {
    this.accouchementPopupOpen = false;
    this.selectedCoupling = null;
    this.accouchementSubmitting = false;
    this.accouchementError = null;
    this.accouchementSuccess = false;
  }

  submitAccouchement(): void {
    if (this.accouchementForm.invalid || !this.selectedCoupling) return;

    this.accouchementSubmitting = true;
    this.accouchementError = null;

    const v = this.accouchementForm.value;
    const req: AccouchementRequest = {
      couplingId:         this.selectedCoupling.id,
      dateAccouchement:   v.dateAccouchement,
      nombreBebeVivants:  v.nombreBebeVivants,
      nombreBebeMorts:    v.nombreBebeMorts,
      noteAccouchement:   v.noteAccouchement || undefined,
    };

    this.couplingService.enregistrerAccouchement(req).subscribe({
      next: () => {
        this.accouchementSubmitting = false;
        this.accouchementSuccess = true;
        if (this.selectedCoupling) {
          this.selectedCoupling.statut = 'TERMINE';
        }
        setTimeout(() => this.closeAccouchement(), 1800);
      },
      error: () => {
        this.accouchementSubmitting = false;
        this.accouchementError = 'Erreur lors de l\'enregistrement. Veuillez réessayer.';
      },
    });
  }

  // ── Pagination ───────────────────────────────────────────────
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
    for (let i = Math.max(0, this.page - delta); i <= Math.min(this.totalPages - 1, this.page + delta); i++) {
      range.push(i);
    }
    return range;
  }

  // ── Helpers ──────────────────────────────────────────────────
  get filteredCouplings(): CouplingDto[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.couplings;
    return this.couplings.filter(c =>
      c.maleCode?.toLowerCase().includes(term) ||
      c.femaleCode?.toLowerCase().includes(term) ||
      c.maleType?.toLowerCase().includes(term) ||
      c.femaleType?.toLowerCase().includes(term) ||
      c.famerName?.toLowerCase().includes(term) ||
      c.note?.toLowerCase().includes(term)
    );
  }

  formatDate(dateStr: string | undefined): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('fr-FR');
  }
}
