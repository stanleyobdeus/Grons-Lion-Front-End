import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { switchMap, tap } from 'rxjs';
import { ConfigService } from '../initializer/config.service';
import { AuthenticationInterceptor } from './authentification.interceptor';

const PUBLIC_PATHS = ['/save-famer', '/create-account'];

function initializeKeycloak(
  keycloak: KeycloakService,
  configService: ConfigService,
) {
  return () => {
    if (PUBLIC_PATHS.some((p) => window.location.pathname.startsWith(p))) {
      return Promise.resolve(true);
    }
    return configService.loadConfig().pipe(
      switchMap((config) => {
        return keycloak.init({
          config: config.keycloak.config,
          initOptions: {
            onLoad: 'login-required',
            silentCheckSsoRedirectUri: `${location.origin}/assets/silent-check-sso.html`,
          },
          bearerExcludedUrls: config.keycloak.bearerExcludedUrls,
        });
      }),
      tap((authenticated) => {
        if (!authenticated) return;
        const tokenParsed = keycloak.getKeycloakInstance()?.tokenParsed as any;
        if (tokenParsed) {
          localStorage.setItem('user', JSON.stringify({
            username: tokenParsed.preferred_username || tokenParsed.sub || '',
            email:     tokenParsed.email        || '',
            firstName: tokenParsed.given_name   || '',
            lastName:  tokenParsed.family_name  || '',
          }));
        }
      }),
    );
  };
}

@NgModule({
  declarations: [],
  imports: [CommonModule, KeycloakAngularModule],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService, ConfigService],
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthenticationInterceptor,
      multi: true,
    },
  ],
})
export class AuthentificationModule {}
