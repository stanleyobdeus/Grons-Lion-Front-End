import {Directive} from '@angular/core';
import {UserRolesBaseDirective} from "./user-roles-base.directive";
import {AdminRoles, ContractRoles, Roles} from "../model/role";

@Directive({
  selector: '[hasContractAdminAccessRoles]'
})
export class HasContractAdminAccessRolesDirective extends UserRolesBaseDirective {

  private readonly ADMIN_CONTRACT = ContractRoles.ADMIN_CONTRACT;

  private readonly ADMIN = AdminRoles.ADMIN;

  protected getRoles(): Roles[] {
    return [this.ADMIN_CONTRACT, this.ADMIN];
  }
}
