import {Directive, Input} from '@angular/core';
import {Roles} from "../model/role";
import {UserRolesBaseDirective} from "./user-roles-base.directive";

@Directive({
  selector: '[hasRoles]'
})
export class HasRolesDirective extends UserRolesBaseDirective {

  private roles: Roles[];

  protected getRoles(): Roles[] {
    return this.roles;
  }

  @Input()
  set hasRoles(roles: Roles[]) {
    this.roles = roles;
  }

}
