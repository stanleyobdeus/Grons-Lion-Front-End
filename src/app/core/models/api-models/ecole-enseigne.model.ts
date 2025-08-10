import {Item} from "./item.model";

export interface EcoleEnseigne {
  "codeBudgetaire": string,
  "codeEcole": string,
  "enseignant": boolean,
  "matiere": Item [],
  "nbChaire": string,
  "niveau": Item [],
  "personnelAdministratif": string,
  "personnelDeSoutien": string,
  "remarque": string,
}
