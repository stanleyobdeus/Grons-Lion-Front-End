import { AdressDto, ImageDto, PageResponse } from '../famer/registration-famer.model';

export interface WorkerCreateDto {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  numeroIdentiteOnwer: string;
  sexe: string;
  phone: string;
  adresse?: AdressDto;
  idFamer?: string;
}

export interface WorkerDto {
  id?: string;
  id_user?: string;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  numeroIdentiteOnwer?: string;
  sexe?: string;
  phone?: string;
  adresse?: AdressDto;
  idFamer?: string;
  imageWorker?: ImageDto;
}

export type WorkerPageResponse = PageResponse<WorkerDto>;
