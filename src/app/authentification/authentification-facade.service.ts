import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { Subject } from 'rxjs';
import { User } from '../core/models/bu-models/user.model';
import { UserRole } from '../rbac/model/user.role';
import { AuthentificationConverter } from './authentification.converter';

@Injectable({
  providedIn: 'root',
})
export class AuthentificationFacadeService {
  private onRole$$ = new Subject<UserRole>();
  onRole$ = this.onRole$$.asObservable();

  private onUserInfo$$ = new Subject<User>();
  onUserInfo$ = this.onUserInfo$$.asObservable();

  constructor(private readonly keycloak: KeycloakService) {
    this.initAuth();
  }

  private async initAuth() {
    const authenticated = await this.keycloak.isLoggedIn();
    console.log(authenticated);
    if (authenticated) {
      console.log('User is authenticated');
      this.keycloak
        .getKeycloakInstance()
        .loadUserInfo()
        .then((user: any) => {
          this.onUserInfo$$.next(AuthentificationConverter.convertToUser(user));
        });

      const token = await this.keycloak.getToken();
      if (token) {
        localStorage.setItem('kc_token', token);
      }

      this.keycloak.getKeycloakInstance().onAuthRefreshSuccess = () => {
        const newToken = this.keycloak.getKeycloakInstance().token;
        if (newToken) {
          localStorage.setItem('kc_token', newToken);
        }
      };
    }
  }

  onLoggedIn$() {
    return this.keycloak.getKeycloakInstance()?.authenticated;
  }

  public login(targetUrl?: string) {
    this.keycloak.login({ redirectUri: targetUrl });
  }

  isTokenExpired() {
    return this.keycloak?.isTokenExpired();
  }

  public logoff() {
    localStorage.removeItem('kc_token');
    localStorage.removeItem('user');
    this.keycloak.logout(window.location.origin);
  }

  async getToken() {
    if (!this?.onLoggedIn$()) {
      return null;
    }
    if (this.isTokenExpired()) {
      try {
        await this.keycloak?.updateToken(20);
      } catch (error) {
        return null;
      }
    }
    return this.keycloak?.getToken();
  }
}
