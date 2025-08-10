export interface ContractDashboardResponse {
  totalSaisie: number;
  totalValider: number;
  totaldg: number;
  totalCabinet: number;
  directionId: number;
  directionName: string;
  mountAvalaible: number;
  mountSpand: number;
}

export interface ContractDashboardBarResponse {
  contratDashbord: ContractDashboardResponse[];
}

