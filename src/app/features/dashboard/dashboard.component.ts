import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { DashboardStats } from './dashboard-stats.model';
import { DashboardService } from './dashboard.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: false,
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('sexChart') private sexChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('typeChart') private typeChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('requestsChart')
  private requestsChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('cageChart') private cageChartRef!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStats | null = null;
  loading = true;
  error = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private charts: Array<Chart<any, any, any>> = [];
  private viewReady = false;
  private dataReady = false;

  private readonly svc = inject(DashboardService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly translate = inject(TranslateService);

  // ─── Lifecycle ───────────────────────────────────────────────────
  ngOnInit(): void {
    this.loadStats();
  }
  ngAfterViewInit(): void {
    this.viewReady = true;
    this.tryInitCharts();
  }
  ngOnDestroy(): void {
    this.destroyCharts();
  }

  // ─── Data loading ────────────────────────────────────────────────
  loadStats(): void {
    this.loading = true;
    this.error = false;
    this.dataReady = false;
    this.svc.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.loading = false;
        this.dataReady = true;
        this.cdr.detectChanges();
        setTimeout(() => this.tryInitCharts(), 0);
      },
      error: () => {
        this.loading = false;
        this.error = true;
      },
    });
  }

  // ─── Charts orchestration ────────────────────────────────────────
  private tryInitCharts(): void {
    if (!this.viewReady || !this.dataReady || !this.stats) return;
    this.destroyCharts();
    this.createSexChart();
    if (this.hasTypeData()) this.createTypeChart();
    this.createRequestsChart();
    this.createCageChart();
  }

  // ── Donut : répartition par sexe ─────────────────────────────────
  private createSexChart(): void {
    const ctx = this.sexChartRef?.nativeElement;
    if (!ctx) return;

    const cfg: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['Mâles', 'Femelles'],
        datasets: [
          {
            data: [this.stats!.animaux.males, this.stats!.animaux.femelles],
            backgroundColor: ['#3a5bc7', '#ec4899'],
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 10,
          },
        ],
      },
      options: {
        cutout: '72%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 18,
              color: '#374151',
              usePointStyle: true,
              font: { size: 12 },
            },
          },
          tooltip: {
            callbacks: {
              label: (item) => `  ${item.label} : ${item.parsed} animaux`,
            },
          },
        },
      },
    };
    this.charts.push(new Chart(ctx, cfg));
  }

  // ── Barres horizontales : animaux par type ────────────────────────
  private createTypeChart(): void {
    const ctx = this.typeChartRef?.nativeElement;
    if (!ctx) return;

    const entries = Object.entries(this.stats!.animaux.parType);
    const palette = [
      '#1a2e5f',
      '#2040a0',
      '#3a5bc7',
      '#4a6abb',
      '#4f74d9',
      '#6b8de3',
      '#93b4f5',
      '#bfdbfe',
    ];

    const cfg: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: entries.map(([k]) => k),
        datasets: [
          {
            label: "Nombre d'animaux",
            data: entries.map(([, v]) => v),
            backgroundColor: entries.map((_, i) => palette[i % palette.length]),
            borderRadius: 8,
            barThickness: 28,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => `  ${item.parsed.x} animaux`,
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: '#f3f4f6' },
            ticks: { color: '#6b7280', font: { size: 12 } },
          },
          y: {
            grid: { display: false },
            ticks: { color: '#374151', font: { size: 12 } },
          },
        },
      },
    };
    this.charts.push(new Chart(ctx, cfg));
  }

  // ── Donut : statut des demandes ───────────────────────────────────
  private createRequestsChart(): void {
    const ctx = this.requestsChartRef?.nativeElement;
    if (!ctx) return;

    const cfg: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['En attente', 'Validées', 'Rejetées'],
        datasets: [
          {
            data: [
              this.stats!.fermes.demandesEnAttente,
              this.stats!.fermes.demandesValidees,
              this.stats!.fermes.demandesRejetees,
            ],
            backgroundColor: ['#f59e0b', '#3a5bc7', '#ef4444'],
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverOffset: 10,
          },
        ],
      },
      options: {
        cutout: '72%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 18,
              color: '#374151',
              usePointStyle: true,
              font: { size: 12 },
            },
          },
          tooltip: {
            callbacks: {
              label: (item) => `  ${item.label} : ${item.parsed} demandes`,
            },
          },
        },
      },
    };
    this.charts.push(new Chart(ctx, cfg));
  }

  // ── Gauge demi-cercle : occupation des cages ──────────────────────
  private createCageChart(): void {
    const ctx = this.cageChartRef?.nativeElement;
    if (!ctx) return;

    const taux = Math.min(100, Math.max(0, this.stats!.cages.tauxOccupation));
    const color = this.cageOccupancyColor;

    const cfg: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        datasets: [
          {
            data: [taux, 100 - taux],
            backgroundColor: [color, '#e5e7eb'],
            borderWidth: 0,
            hoverOffset: 0,
          },
        ],
      },
      options: {
        rotation: -90,
        circumference: 180,
        cutout: '80%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
      },
    };
    this.charts.push(new Chart(ctx, cfg));
  }

  private destroyCharts(): void {
    this.charts.forEach((c) => c.destroy());
    this.charts = [];
  }

  // ─── Helpers / getters ───────────────────────────────────────────
  hasTypeData(): boolean {
    return (
      !!this.stats?.animaux.parType &&
      Object.keys(this.stats.animaux.parType).length > 0
    );
  }

  get todayFormatted(): string {
    const localeMap: Record<string, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', ht: 'fr-FR' };
    const locale = localeMap[this.translate.currentLang] ?? 'fr-FR';
    return new Date().toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  get cageOccupancyColor(): string {
    const t = this.stats?.cages.tauxOccupation ?? 0;
    if (t >= 90) return '#ef4444';
    if (t >= 70) return '#f59e0b';
    return '#3a5bc7';
  }

  get cageGradient(): string {
    const t = this.stats?.cages.tauxOccupation ?? 0;
    if (t >= 90) return 'linear-gradient(135deg, #dc2626, #ef4444)';
    if (t >= 70) return 'linear-gradient(135deg, #d97706, #f59e0b)';
    return 'linear-gradient(135deg, #2040a0, #3a5bc7)';
  }

  get occupancyLabel(): string {
    const t = this.stats?.cages.tauxOccupation ?? 0;
    if (t >= 90) return 'DASHBOARD.OCC_CRITICAL';
    if (t >= 70) return 'DASHBOARD.OCC_HIGH';
    if (t >= 50) return 'DASHBOARD.OCC_MODERATE';
    return 'DASHBOARD.OCC_AVAILABLE';
  }

  get totalDemandes(): number {
    if (!this.stats) return 0;
    return (
      this.stats.fermes.demandesEnAttente +
      this.stats.fermes.demandesValidees +
      this.stats.fermes.demandesRejetees
    );
  }
}
