import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, Observable, of, tap } from 'rxjs';
import { ConfigService } from '../../initializer/config.service';
import { AddDocumentRequest } from '../models/api-models/add-document.request';
import { BarEmployeDirectionResponse } from '../models/api-models/bar-employe-direction.response';
import { BudgetResponse } from '../models/api-models/budget.response';
import {
  ContractDashboardBarResponse,
  ContractDashboardResponse,
} from '../models/api-models/contract-dashboard.response';
import { ContractSearchRequest } from '../models/api-models/contract-search.request';
import { Contrat } from '../models/api-models/contrat.model';
import { DashboardFilterRequest } from '../models/api-models/dashboard-filter.request';
// import { DirectionBudgetResponse } from '../models/api-models/direction.model';
import { EmployeDocumentListResponse } from '../models/api-models/employe-document-list.response';
import { EmployeListDirectionGenderResponse } from '../models/api-models/employe-list-direction-gender.response';
import { EmployeListResponse } from '../models/api-models/employe-list.response';
import { Employe } from '../models/api-models/employe.model';
import { ItemEN } from '../models/api-models/item-en.model';
import { Item } from '../models/api-models/item.model';
// import { MessageResponse } from '../models/api-models/message.response';
import { UserConnectResponse } from '../models/api-models/user-connect.response';
import { UserRoleResponse } from '../models/api-models/user-role.response';
import { AnneeFiscale } from '../models/bu-models/annee-fiscale.model';

@Injectable({
  providedIn: 'root',
})
export class ApiGateway {
  private backendUrl: string | undefined;
  httpClient = inject(HttpClient);

  constructor() {
    inject(ConfigService)
      .config$.pipe(
        takeUntilDestroyed(),
        map((config) => config?.['sigerh-core']?.endpoint ?? ''),
        tap((sigerhCoreEndpoint) => (this.backendUrl = sigerhCoreEndpoint))
      )
      .subscribe();
  }

  // public getContractByPage(contractSearchRequest: ContractSearchRequest, search?: string): Observable<ContractListResponse> {
  //   const url = `${this.backendUrl}/contratByPage`;
  //   const param = {'search': search};
  //   return this.httpClient.post<ContractListResponse>(url, contractSearchRequest, {params: param});
  // }

  public getDirection() {
    return this.httpClient.get<Item[]>(this.backendUrl + 'sigempDirections');
  }

  // public getDirectionBudget() {
  //   return this.httpClient.get<DirectionBudgetResponse[]>(
  //     this.backendUrl + 'sigempBudgetDirection'
  //   );
  // }

  public getAllNomenclature() {
    return this.httpClient.get<Item[]>(this.backendUrl + 'items/nomenclature');
  }

  public getBanque() {
    return this.httpClient.get<Item[]>(this.backendUrl + '/items/banque');
  }

  public getPoste() {
    return this.httpClient.get<Item[]>(this.backendUrl + 'sigempPostes');
  }

  public connect() {
    return this.httpClient.get<UserConnectResponse>(
      '../../../assets/mock/user.json'
    );
  }

  public getService() {
    return this.httpClient.get<Item[]>('../../../assets/mock/services.json');
  }

  public getStudyLevel() {
    return this.httpClient.get<Item[]>('../../../assets/mock/studyLevel.json');
  }

  public getMaritalStatus() {
    return this.httpClient.get<Item[]>(
      '../../../assets/mock/maritalStatus.json'
    );
  }

  public getServiceByDirection(id: number) {
    return this.httpClient.get<Item[]>(
      this.backendUrl + '/sigempServiceByDirection/' + id
    );
  }

  public getDepartment() {
    return this.httpClient.get<ItemEN[]>(
      this.backendUrl + 'items/sigempDepartement'
    );
  }

  public getCommuneByDepartment(id: number) {
    return this.httpClient.get<ItemEN[]>(
      this.backendUrl + 'items/sigempCommuneByDepartement/' + id
    );
  }

  // public getcontratHistorique(historiqueContratRequest: HistoriqueContratRequest) {
  //   const params = {'search': historiqueContratRequest?.search};
  //   return this.httpClient.post<Response<HistoriqueItemResponse>>(this.backendUrl + '/contratHistorique', historiqueContratRequest, {params: params});
  // }

  // public createContrat(createContractRequest: CreateContractRequest) {
  //   return this.httpClient.post<MessageResponse>(
  //     this.backendUrl + '/createContractuel',
  //     createContractRequest
  //   );
  // }

  public getHistoriqueById(id: number) {
    const param = { id: id };
    return this.httpClient.get<Contrat>(
      this.backendUrl + '/contratRenouvlement',
      { params: param }
    );
  }

  public getInactifYear(): Observable<AnneeFiscale[]> {
    return this.httpClient.get<AnneeFiscale[]>(
      this.backendUrl + '/anneeInactif'
    );
  }

  getContractById(id: number) {
    const param = { id: id };
    return this.httpClient.get<Contrat>(this.backendUrl + '/contratById', {
      params: param,
    });
  }

  getEmployeByCode(code: number) {
    return this.httpClient.get<Employe>(
      this.backendUrl + '/sigempEmployes/' + code
    );
  }

  changeEtatContrat(contratIds: number[], state: string): Observable<boolean> {
    const param = { etat: state };
    return this.httpClient.post<boolean>(
      this.backendUrl + '/changeEtatContrat',
      { ids: contratIds },
      { params: param }
    );
  }

  getUserRoles(userUUID: string) {
    return of({
      userUUID: userUUID,
      roles: new Set<string>('admin'),
    } as UserRoleResponse);
  }

  contractDashboard() {
    return this.httpClient.get<ContractDashboardResponse>(
      this.backendUrl + '/contratDashCount'
    );
  }

  empActiveTotal(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<number>(
      this.backendUrl + '/empActiveTotal',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  contratDashBar() {
    return this.httpClient.get<ContractDashboardBarResponse>(
      this.backendUrl + '/contratDashBar',
      { headers: this.getHeader() }
    );
  }

  contractDashboardBudgetByDirection() {
    return this.httpClient.get<ContractDashboardBarResponse>(
      this.backendUrl + '/contratDashBarBudget'
    );
  }

  contractDashboardBudgetGlobal() {
    return this.httpClient.get<ContractDashboardResponse>(
      this.backendUrl + '/contratDashPie'
    );
  }

  private getHeader(): HttpHeaders {
    const headers = new HttpHeaders();
    headers.set('Access-Control-Allow-Origin: *', 'application/json');
    headers.set('access-control-allow-origin: *', 'charset=utf-8');
    return headers;
  }

  getEmployeByPage(
    contractSearchRequest: ContractSearchRequest,
    search: string
  ) {
    const url = `${this.backendUrl}/sigempEmployesByPage`;
    const param = { search: search };
    return this.httpClient.post<EmployeListResponse>(
      url,
      contractSearchRequest,
      { params: param }
    );
  }

  getDocumentEmployeByPage(
    contractSearchRequest: ContractSearchRequest,
    id: number
  ) {
    const url = `${this.backendUrl}/getDocEmp`;
    return this.httpClient.post<EmployeDocumentListResponse>(
      `${url}/${id}`,
      contractSearchRequest
    );
  }

  totalProfesseur(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<number>(
      this.backendUrl + '/professeurCount',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  totalEmploye(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<number>(
      this.backendUrl + '/empTotal',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  totalContractuel(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<number>(
      this.backendUrl + '/empContractant',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  barChartEmployeByDirection(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<BarEmployeDirectionResponse[]>(
      this.backendUrl + '/empParDirection',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  totalEmployeByDirectionAndGender(
    dashboardFilterRequest: DashboardFilterRequest
  ) {
    return this.httpClient.post<EmployeListDirectionGenderResponse[]>(
      this.backendUrl + '/empListGender',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  pyramidAge(dashboardFilterRequest: DashboardFilterRequest) {
    return this.httpClient.post<BarEmployeDirectionResponse[]>(
      this.backendUrl + '/pyramideAge',
      dashboardFilterRequest ? dashboardFilterRequest : {}
    );
  }

  // createEmploye(createEmployeRequest: CreateEmployeRequest) {
  //   return this.httpClient.post<MessageResponse>(
  //     this.backendUrl + '/sigempEmployes',
  //     createEmployeRequest
  //   );
  // }

  isExistNinu(ninu: string) {
    const param = { nif: ninu };
    return this.httpClient.get<any>(this.backendUrl + '/empByNif', {
      params: param,
    });
  }

  isExistCinu(cinu: any) {
    const param = { cin: cinu };
    return this.httpClient.get<any>(this.backendUrl + '/empByCin', {
      params: param,
    });
  }

  getAnneeFiscale() {
    return this.httpClient.get<AnneeFiscale>(this.backendUrl + '/getBudget');
  }

  getCurrentDate() {
    return this.httpClient.get<Date>(this.backendUrl + '/currentDate');
  }

  getCurrentBudget() {
    return this.httpClient.get<BudgetResponse>(
      this.backendUrl + '/mountAvailable'
    );
  }

  addDocument(documentRequest: AddDocumentRequest, idEmploye: number) {
    const formData = new FormData();
    formData.append('datas', documentRequest.datas);
    formData.append('description', documentRequest.description);

    return this.httpClient.post<any>(
      `${this.backendUrl}/docEmployes/${idEmploye}`,
      formData
    );
  }

  removeDocument(idDocument: number) {
    return this.httpClient.get<any>(
      `${this.backendUrl}/deleteDocEmploye/${idDocument}`
    );
  }

  downloadDocument(idDocument: any) {
    return this.httpClient.get(`${this.backendUrl}/telecharger/${idDocument}`, {
      responseType: 'blob',
    });
  }

  // createFormation(createFormation: CreateFormation) {
  //   return this.httpClient.post<MessageResponse>(
  //     this.backendUrl + '/saveFormation',
  //     [createFormation]
  //   );
  // }
}
