import {HistoriqueContratFilterRequest} from "./historique-contrat-filter.request";
import {PageRequest} from "./page.request";

export interface HistoriqueContratRequest extends PageRequest {
  historiqueContratFilter: HistoriqueContratFilterRequest,
}
