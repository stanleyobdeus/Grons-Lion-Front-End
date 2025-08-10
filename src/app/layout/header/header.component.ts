import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthentificationFacadeService } from '../../authentification/authentification-facade.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false,
})
export class HeaderComponent implements OnInit {
  selectedFlag = this.flagForLang(localStorage.getItem('appLang') || 'ht');

  userDisplayName = 'Admin';
  userSubLabel    = '';
  userInitials    = '';

  private readonly authService = inject(AuthentificationFacadeService);
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);

  @Output() menuToggle = new EventEmitter<void>();

  toggleMenu() {
    this.menuToggle.emit();
  }

  ngOnInit(): void {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const u = JSON.parse(stored);
        const fn = (u.firstName || '').trim();
        const ln = (u.lastName  || '').trim();
        this.userDisplayName = fn || ln ? `${fn} ${ln}`.trim() : (u.username || 'Admin');
        this.userSubLabel    = u.email || u.username || '';
        this.userInitials    = ((fn[0] || '') + (ln[0] || '')).toUpperCase() || (u.username?.[0] || 'A').toUpperCase();
      } catch { /* localStorage corrompu */ }
    }
  }

  private flagForLang(code: string): { icon: string; label: string } {
    const map: Record<string, { icon: string; label: string }> = {
      en: { icon: 'flag-united-kingdom', label: 'English' },
      fr: { icon: 'flag-france', label: 'Français' },
      es: { icon: 'flag-spain', label: 'Español' },
      ht: { icon: 'flag-haiti', label: 'Kreyol' },
    };
    return map[code] ?? { icon: 'flag-france', label: 'Français' };
  }

  selectLanguage(code: string) {
    const validCodes = ['en', 'fr', 'es', 'ht'];
    const lang = validCodes.includes(code) ? code : 'fr';
    this.selectedFlag = this.flagForLang(lang);
    this.translate.use(lang);
    localStorage.setItem('appLang', lang);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  logoff() {
    this.authService.logoff();
  }
}
