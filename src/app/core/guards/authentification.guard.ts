import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthentificationService } from '../../authentification/authentification.service';
import { RbacUtils } from '../../rbac/rbac-utils';
import { UserRoleService } from '../../rbac/service/user-role.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  let auth = inject(AuthentificationService);
  if (auth.isAuthentificated()) {
    return true;
  }
  auth.login(state.url);
  return false;
};

export const RoleGuard: CanActivateFn = (route, state) => {
  return RbacUtils.isGranted(
    route.data['roles'],
    inject(UserRoleService)._userRole()
  );
};
