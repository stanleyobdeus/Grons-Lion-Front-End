import {AnneeFiscale} from "./annee-fiscale.model";

export interface User {
  "nom": string,
  "prenom": string,
  "departement": number,
  "direction": number,
  "NomUtilisateur": string
  "active": boolean,
  "annee": string
  "anneeFiscale": AnneeFiscale,
}

export interface RoleUser {
  roles: Set<string>
}
