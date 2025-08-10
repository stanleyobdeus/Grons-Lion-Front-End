import {EmployeeTypeAccess} from "./employee-type-acces.role";
import {Roles} from "./role";

export interface UserRole {
  username: string,
  roles: Set<Roles>
  dataAccess: EmployeeTypeAccess,
}
