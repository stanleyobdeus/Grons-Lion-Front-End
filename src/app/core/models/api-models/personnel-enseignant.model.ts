import {Item} from "./item.model";
import {EcoleEnseigne} from "./ecole-enseigne.model";

export interface PersonnelEnseignant{
  "codeBudgetaire": string,
  "codeEcole": string,
  "ecoleEnseigne": EcoleEnseigne[],
  "enseignant": true,
  "id": number,
  "matiere":Item [],
  "nbChaire": string,
  "niveau":Item [],
  "nomEcole": string,
  "personnelAdministratif": string,
  "personnelDeSoutien": string,
  "remarque": string
}
