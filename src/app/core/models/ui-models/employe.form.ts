import {DirectionBudget} from "./direction-budget.model";

export interface EmployeForm {

  nomenclature: number,
  direction: DirectionBudget,
  dateDebut: string,
  dateFin: string,

  service: string,
  codeBudgetaire: string,
  montant: string,
  montantEnLettre: string,

  departementAffection: string,
  numeroCompte: string,
  banque: number,
  titre: number,


  nom: string,
  prenom: string,
  dateNaissance: string,
  departementNaissance: string,
  communeNaissance: string,
  lieuNaissance: string,

  sexe: string,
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
  dateNomination: string

}
