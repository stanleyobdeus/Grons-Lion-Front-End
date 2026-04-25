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
  pregnant: boolean;
  freeToCoupling: boolean;
  accouchementEnregistre: boolean;

  // Ferme
  famerId: string;
  famerName: string;
}

export interface CouplingPage {
  content: CouplingDto[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
