import {ContratSearchFilterRequest} from "./contrat-search-filter.request";
import {EmployeSearchFilterRequest} from "./employe-search-filter.request";
import {HistoriqueContratFilterRequest} from "./historique-contrat-filter.request";
import {PresenceFilterRequest} from "./presence-filter.request";

export interface ContractSearchRequest {
  "advenceSearch"?: number,
  "contratSearchFilter"?: ContratSearchFilterRequest,
  "employeSearchFilter"?: EmployeSearchFilterRequest,
  "historiqueContratFilter"?: HistoriqueContratFilterRequest,
  "presenceFilter"?: PresenceFilterRequest,
  "reccordByPage": number,
  "search"?: string,
  "startPage": number
}
