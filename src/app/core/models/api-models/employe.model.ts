import {Adresse} from "./adresse.model";
import {Departement} from "./departement.model";
import {Item} from "./item.model";
import {EcoleGne} from "./ecole-gne.model";
import {Picture} from "./picture.model";
import {PersonnelEnseignant} from "./personnel-enseignant.model";

export interface Employe {
  "addresse"?: Adresse,
  "categorie"?: number,
  "categories"?: string,
  "cin"?: string,
  "code"?: string,
  "codeBudgetaire"?: string,
  "consultant"?: boolean,
  "createUser"?: string,
  "dapartementAffection"?: number,
  "dateContrat"?: string,
  "dateFinContratString"?: string,
  "dateNaissance"?: string,
  "dateNaissanceString"?: string,
  "dateNomination"?: string,
  "dateNominationString"?: string,
  "ecoleGne"?: EcoleGne[],
  "email"?: string,
  "email2"?: string,
  "formations"?: FormationEmploye[],
  "id"?: number
  "idDir"?: number,
  "idPoste"?: number,
  "idSer"?: number,
  "lieuNaissance"?: Adresse,
  "matrimonial"?: string,
  "nif"?: string,
  "niveauEtude"?: string,
  "nom"?: string,
  "nomService"?: string,
  "nomdirection"?: string,
  "perEns"?: boolean,
  "persEnsAdmin"?: string,
  "persSoutien"?: string
  "personnelAdministratif"?: boolean,
  "personnelEnseignant"?: PersonnelEnseignant,
  "personnelEnseignant1"?: PersonnelEnseignant[ ],
  "picture"?: Picture,
  "poste"?: Item[],
  "prenom"?: string,
  "reference"?: string,
  "remarque"?: string,
  "salaire"?: number,
  "sexe"?: string,
  "sigempDepartement"?: Departement
  "status"?: string,
  "tel"?: string,
  "tel2"?: string,
  "telMobileRef"?: string,
  "telRef"?: string,
  "type"?: string,
  "updateUser"?: string,
}

export interface FormationEmploye {
  "autresNiveau"?: string,
  "empId"?: number,
  "id"?: number,
  "niveau"?: string,
  "nom"?: string,
}
