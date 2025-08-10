import { Roles } from './model/role';
import { UserRole } from './model/user.role';

export class RbacUtils {
  public static isGranted(roles: Roles[], userRole: UserRole) {
    if (!this.isEmptyRole(userRole)) {
      return !!roles.find((role) => userRole.roles.has(role));
    }
    return false;
  }

  private static isEmptyRole(userRole: any) {
    return !(userRole && userRole.roles && userRole.roles.size > 0);
  }
}
