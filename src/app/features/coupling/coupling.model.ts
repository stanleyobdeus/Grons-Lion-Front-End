export type StatutCouplage = 'EN_ATTENTE' | 'ECHEC' | 'TERMINE';

export interface CouplingDto {
  id: string;

  // Mâle
  maleId: string;
  maleCode: string;
  maleType: string;
  maleCage: string;

  // Femelle
  femaleId: string;
  femaleCode: string;
  femaleType: string;
  femaleCage: string;

  // Couplage
  dateCoupling: string;
  dateAccouchementPrevu?: string;
  dateNotificationAccouchement?: string;
  note?: string;
  statut: StatutCouplage;

  // Ferme
  famerId: string;
  famerName: string;
}

export interface AccouchementRequest {
  couplingId: string;
  dateAccouchement: string;
  nombreBebeVivants: number;
  nombreBebeMorts: number;
  noteAccouchement?: string;
}

export interface CouplingPage {
  content: CouplingDto[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
