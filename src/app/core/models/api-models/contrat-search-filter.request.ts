export interface ContratSearchFilterRequest {
  contratAnneeFiscalId?: number,
  departementSelected?: number,
  endMontant?: number
  etatSelected?: string,
  idDirection?: number,
  idLigne?: number,
  startMontant?: number,
  stat?: string,
  statut?: string[],
  userContrat?: string
}
