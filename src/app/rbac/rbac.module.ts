import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HasRolesDirective} from './directive/has-roles.directive';
import {UserRoleService} from "./service/user-role.service";
import {HasContractAccessRolesDirective} from './directive/has-contract-access-roles.directive';
import {HasContractAdminAccessRolesDirective} from "./directive/has-contract-admin-access-roles.directive";
import {IsAuthenticated} from "./directive/is-authenticated.directive";


@NgModule({
  declarations: [
    HasRolesDirective,
    HasContractAccessRolesDirective, HasContractAdminAccessRolesDirective
    , IsAuthenticated],
  exports: [HasRolesDirective, HasContractAccessRolesDirective, HasContractAdminAccessRolesDirective, IsAuthenticated],
  imports: [
    CommonModule
  ], providers: [UserRoleService]
})
export class RbacModule {
}
