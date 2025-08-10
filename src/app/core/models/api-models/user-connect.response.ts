import {AnneeFiscale} from "../bu-models/annee-fiscale.model";

export interface UserConnectResponse {
  "anneeFiscale": AnneeFiscale,
  "authantificate": boolean,
  "departement": number,
  "direction": number,
  "nom": string,
  "nomComplet": string,
  "password": string,
  "prenom": string,
  "sexe": string,
  "utilisateur": string
  "uuid": string
}
