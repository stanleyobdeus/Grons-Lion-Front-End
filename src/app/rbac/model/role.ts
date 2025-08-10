export enum AdminRoles {
  ADMIN = "admin",
}

export enum EmployeeRoles {
  ADMIN_EMPLOYEE = "admin_employee",
  OPERATOR_EMPLOYEE = "operator_employee",
  ADMIN_OPERATOR_EMPLOYEE = "admin_operator_employee"
}

export enum ContractRoles {
  ADMIN_CONTRACT = "admin_contract",
  OPERATOR_CONTRACT = "operator_contract",
  ADMIN_OPERATOR_CONTRACT = "admin_operator_contract"
}

export type Roles = AdminRoles | EmployeeRoles | ContractRoles
