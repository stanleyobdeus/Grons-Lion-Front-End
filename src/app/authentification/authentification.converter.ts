import { User } from '../core/models/bu-models/user.model';

export class AuthentificationConverter {
  // public static convertToUserRole(userRole: RoleUser) {
  //   return {
  //     roles: this.parseRole(userRole.roles),
  //     dataAccess: null,
  //   } as UserRole;
  // }

  // private static parseRole(roles: Set<string>) {
  //   let rolesSet = new Set<Roles>();
  //   roles.forEach((role) => {
  //     let roleParsed = ContractRoles[role];
  //     if (roleParsed) {
  //       rolesSet.add(roleParsed);
  //     }
  //   });
  //   return rolesSet;
  // }

  public static convertToUser(userInfo: any): User {
    return {
      nom: userInfo.family_name,
      prenom: userInfo.given_name,
    } as User;
  }
}
