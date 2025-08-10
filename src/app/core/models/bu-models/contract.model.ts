export interface Contract {

  nomenclature: number,
  direction: number,
  dateDebut: string,
  dateFin: string,

  service: number,
  codeBudgetaire: string,
  montant: string,
  montantEnLettre: string,

  departementAffection: string,
  numeroCompte: string,
  banque: string,
  titre: number,


  nom: string,
  prenom: string,
  dateNaissance: string,

  departementNaissance: string,
  communeNaissance: string,
  lieuNaissance: string,

  sexe: Sexe,
  telePhoneMobil: string,
  telePhone: string,

  statutMatrimonial: string,
  emailPersonel: string,
  email: string,

  departementAdresse: string,
  communeAdresse: string,
  niveauEtude: string,

  adresse: string,

  nif: string,
  cin: string,
  reference: string,
  telReference: string,
  telAddReference: string,
}

export type Sexe = 'F' | 'H' | null;
