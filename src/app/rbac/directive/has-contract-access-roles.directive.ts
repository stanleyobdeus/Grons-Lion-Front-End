import {Directive} from '@angular/core';
import {UserRolesBaseDirective} from "./user-roles-base.directive";
import {AdminRoles, ContractRoles, Roles} from "../model/role";

@Directive({
  selector: '[hasContractAccessRoles]'
})
export class HasContractAccessRolesDirective extends UserRolesBaseDirective {

  private readonly OPERATOR_CONTRACT = ContractRoles.OPERATOR_CONTRACT;
  private readonly ADMIN_OPERATOR_CONTRACT = ContractRoles.ADMIN_OPERATOR_CONTRACT;
  private readonly ADMIN_CONTRACT = ContractRoles.ADMIN_CONTRACT;

  private readonly ADMIN = AdminRoles.ADMIN;

  protected getRoles(): Roles[] {
    return [this.OPERATOR_CONTRACT, this.ADMIN_CONTRACT, this.ADMIN_OPERATOR_CONTRACT, this.ADMIN];
  }
}
