import { inject, Injectable, NgZone, OnDestroy } from '@angular/core';
import { fromEvent, merge, Subscription } from 'rxjs';
import { AuthentificationService } from '../../authentification/authentification.service';

const INACTIVITY_MS = 5 * 60 * 1000;

@Injectable({ providedIn: 'root' })
export class SessionService implements OnDestroy {
  private timer: ReturnType<typeof setTimeout> | null = null;
  private sub: Subscription | null = null;

  private readonly ngZone = inject(NgZone);
  private readonly authService = inject(AuthentificationService);

  start(): void {
    if (!this.authService.isAuthentificated()) return;

    this.ngZone.runOutsideAngular(() => {
      this.sub = merge(
        fromEvent(document, 'mousemove'),
        fromEvent(document, 'click'),
        fromEvent(document, 'keydown'),
        fromEvent(document, 'scroll', {
          passive: true,
        } as EventListenerOptions),
        fromEvent(document, 'touchstart', {
          passive: true,
        } as EventListenerOptions),
      ).subscribe(() => this.reset());
    });

    this.reset();
  }

  private reset(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.ngZone.run(() => this.expire());
    }, INACTIVITY_MS);
  }

  private expire(): void {
    this.stop();
    localStorage.removeItem('kc_token');
    this.authService.logoff();
  }

  stop(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.sub?.unsubscribe();
    this.sub = null;
  }

  ngOnDestroy(): void {
    this.stop();
  }
}
