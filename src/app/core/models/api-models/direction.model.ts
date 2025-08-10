import { Departement } from './departement.model';

export interface Direction {
  departement?: number;
  id: number;
  nom: string;
  sigempDepartement?: Departement;
}

// export interface DirectionBudgetResponse {
//   id?: number;
//   idDirection?: number;
//   idBuget?: number;
//   montant?: number;
//   sigempDirections?: Direction;
//   codeBudgetaire?: string;
//   mountAvailable?: number;
//   budgetSet?: boolean;
//   countContrat?: number;
//   idLigneBudgetaire?: number;
//   ligneBudgetaire?: LigneBudgetaire;
// }

// export class LigneBudgetaire {
//   id: number;
//   code: string;
//   description: string;
//   idAnneeFiscale: number;
// }
