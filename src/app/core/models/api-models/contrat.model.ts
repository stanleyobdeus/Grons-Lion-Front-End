import {Banque} from "./banque.model";
import {Direction} from "./direction.model";
import {Employe} from "./employe.model";
import {MatiereEnseignee} from "./matiere-enseignee.model";
import {Item} from "./item.model";

export interface Contrat {
  anneeFiscale: string,
  anneeFiscaleId: number,
  banque: Banque,

  codeEcode?: string,
  createDate?: string,
  createUser?: string,
  dateDebutString: string,
  dateDebutq: string,
  dateFinString: string,
  dateFinq: string,
  direction: Direction,
  employe: Employe,

  etat: string,
  heure: number,
  id: number,
  idBanque: number,
  idDirection: number,
  idLigneBudgetaire: number,
  idPoste: number,
  idServices: number,

  montant: number,
  montantAnnuel: number,
  montantEnLettres: string,
  montantMensuel: number,
  nomEcole: string,

  statut: string,
  typeContrat: string,
  updateDate: string,
  updateUser: string

  "matiereEnseignee": MatiereEnseignee[],
  numeroCompte: string,

  "nomenclature": Item
  "poste": Item,
  "service": Item
}
