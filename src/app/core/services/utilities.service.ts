import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/api-models/item.model';
import { ApiGateway } from './api.gateway';
// import {DirectionBudgetResponse} from "../models/api-models/direction.model";
import { AnneeFiscale } from '../models/bu-models/annee-fiscale.model';

@Injectable({
  providedIn: 'root',
})
export class UtilitiesService {
  private apiGeteway = inject(ApiGateway);

  public getDirection(): Observable<Item[]> {
    return this.apiGeteway.getDirection();
  }

  // public getDirectionBudget(): Observable<DirectionBudgetResponse[]> {
  //   return this.apiGeteway.getDirectionBudget();
  // }

  public getBanque(): Observable<Item[]> {
    return this.apiGeteway.getBanque();
  }

  public getPoste(): Observable<Item[]> {
    return this.apiGeteway.getPoste();
  }

  public getNomenclature(): Observable<Item[]> {
    return this.apiGeteway.getAllNomenclature();
  }

  public getService() {
    return this.apiGeteway.getService();
  }

  public getServiceByDirection(id: number) {
    return this.apiGeteway.getServiceByDirection(id);
  }

  public getDepartment() {
    return this.apiGeteway.getDepartment();
  }

  public getCommuneByDepartment(id: number) {
    return this.apiGeteway.getCommuneByDepartment(id);
  }

  public getStudyLevel() {
    return this.apiGeteway.getStudyLevel();
  }

  public getMaritalStatus() {
    return this.apiGeteway.getMaritalStatus();
  }

  getInactifYear() {
    return this.apiGeteway.getInactifYear();
  }

  getAnneeFiscale(): Observable<AnneeFiscale> {
    return this.apiGeteway.getAnneeFiscale();
  }

  getCurrentDate() {
    return this.apiGeteway.getCurrentDate();
  }

  getCurrentBudget() {
    return this.apiGeteway.getCurrentBudget();
  }
}
