import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap, zip } from 'rxjs';

import { UserService } from '../core/services/user.service';
import { UtilitiesService } from '../core/services/utilities.service';
import { AuthentificationFacadeService } from './authentification-facade.service';

@Injectable({
  providedIn: 'root',
})
export class AuthentificationService {
  private readonly userService = inject(UserService);
  // private readonly userRoleService = inject(UserRoleService);
  private readonly authentificationFacadeService = inject(
    AuthentificationFacadeService
  );
  private readonly utilitiesService = inject(UtilitiesService);

  constructor() {
    this.initRole();
  }

  public isAuthentificated() {
    return this.authentificationFacadeService.onLoggedIn$();
  }

  private initRole() {
    zip(
      this.authentificationFacadeService.onRole$,
      this.authentificationFacadeService.onUserInfo$
      // this.utilitiesService.getAnneeFiscale()
    )
      .pipe(
        tap(([roles, userInfo]) => {
          //  this.userRoleService.initUserRole$(roles);
          // userInfo.anneeFiscale = anneeFiscale;
          this.userService.initCurrentUser$$(userInfo);
        }),
        takeUntilDestroyed()
      )
      .subscribe();
  }

  public login(targetUrl?: string) {
    this.authentificationFacadeService.login(targetUrl);
  }

  public logoff() {
    this.authentificationFacadeService.logoff();
  }

  public getToken() {
    return this.authentificationFacadeService.getToken();
  }
}
