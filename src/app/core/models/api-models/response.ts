import {Contrat} from "./contrat.model";

export interface Response<T> {
  lBeans: T[],
  "pageSize": number,
  "success": boolean,
  "totalElment": number
}
