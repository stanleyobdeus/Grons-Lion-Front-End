import { PageResponse } from '../../shared/models/famer/registration-famer.model';

export interface CageImageDto {
  id?: string;
  image?: string | number[] | null;
  filname?: string;
  type?: string;
  file_size?: number;
  contentype?: string;
}

export interface CageDto {
  id: string;
  nom: string;
  code?: string;
  capacity: number;
  animalsCount: number;
  description?: string;
  image?: CageImageDto | null;
  famerId?: string;
  famerName?: string;
}

export interface CageCreateFormDto {
  nom: string;
  capacity: number;
  description?: string;
}

export type CagePage = PageResponse<CageDto>;
