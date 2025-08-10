import {
  AfterViewInit,
  Component,
  inject,
  NgZone,
  OnInit,
  ViewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { MdbSidenavComponent } from 'mdb-angular-ui-kit/sidenav';
import { fromEvent } from 'rxjs';
import { filter } from 'rxjs/operators';
import { AuthentificationService } from './authentification/authentification.service';
import { SessionService } from './core/services/session.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('sidenav', { static: false }) sidenav?: MdbSidenavComponent;

  mode = window.innerWidth >= 1400 ? 'side' : 'over';
  hidden = window.innerWidth >= 1400 ? false : true;
  showLayout = true;

  private readonly sessionService = inject(SessionService);
  private readonly authService = inject(AuthentificationService);
  private readonly router = inject(Router);
  private readonly translate = inject(TranslateService);

  constructor(private ngZone: NgZone) {}

  ngOnInit(): void {
    const savedLang = localStorage.getItem('appLang') || 'ht';
    this.translate.setDefaultLang(savedLang);
    this.translate.use(savedLang);
    const isPublic = (url: string) => url.includes('save-famer') || url.includes('create-account');
    this.showLayout = !isPublic(this.router.url);
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        this.showLayout = !isPublic(e.urlAfterRedirects);
      });

    if (this.authService.isAuthentificated()) {
      this.sessionService.start();
    }
  }

  ngAfterViewInit() {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'resize').subscribe(() => {
        if (window.innerWidth < 1400 && this.mode !== 'over') {
          this.ngZone.run(() => {
            this.mode = 'over';
            this.hideSidenav();
          });
        } else if (window.innerWidth >= 1400 && this.mode !== 'side') {
          this.ngZone.run(() => {
            this.mode = 'side';
            this.showSidenav();
          });
        }
      });
    });
  }

  hideSidenav() {
    setTimeout(() => {
      if (this.sidenav) this.sidenav.hide();
    }, 0);
  }

  showSidenav() {
    setTimeout(() => {
      if (this.sidenav) this.sidenav.show();
    });
  }

  toggleSidenav() {
    if (this.sidenav) this.sidenav.toggle();
  }
}
