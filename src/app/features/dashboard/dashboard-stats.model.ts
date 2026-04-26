export interface DashboardStats {
  fermes: FermesStats;
  animaux: AnimauxStats;
  cages: CagesStats;
  naissances: NaissancesStats;
}

export interface FermesStats {
  totalFermes: number;
  totalWorkers: number;
  demandesEnAttente: number;
  demandesValidees: number;
  demandesRejetees: number;
}

export interface AnimauxStats {
  total: number;
  males: number;
  femelles: number;
  enGestation: number;
  parType: Record<string, number>;
}

export interface CagesStats {
  totalCages: number;
  capaciteTotale: number;
  animauxEnCage: number;
  tauxOccupation: number;
}

export interface NaissancesStats {
  totalAccouchements: number;
  accouchementsCeMois: number;
  bebesSauvesCeMois: number;
  bebesMortsCeMois: number;
}
