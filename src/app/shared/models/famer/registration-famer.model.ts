export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface AdressDto {
  id?: string;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  latitude?: string;
  longitude?: string;
}

export interface ImageDto {
  id?: string;
  image?: string | number[] | null;
  filname?: string;
  type?: string;
  file_size?: number;
  contentype?: string;
}

export interface RegistrationFamerDto {
  id?: string;
  onwerFirstname: string;
  onwerLastName?: string;
  onwerUsername?: string;
  onwerPassword?: string;
  onwerSexe?: string;
  onwerTelephone?: string;
  onwerEmail?: string;
  numeroIdentiteOnwer?: string;
  addressOnwer?: AdressDto;
  onwerImage?: ImageDto;
  famerName?: string;
  famerTelephone?: string;
  famerEmail?: string;
  nombreWorker?: string;
  addressFamer?: AdressDto;
  famerImage?: ImageDto;
  status?: string;
  validerBy?: string;
  validerDate?: string;
  validerCommentaire?: string;
  description?: string;
  typeFarmer?: string;
  surfaceFamer?: string;
  nombreCage?: string;
  creationDate?: Date;
  numberEnregistrement?: string;
  hasElectricity?: boolean;
  isFenced?: boolean;
  legalStatus?: string;
  businessLicenseDate?: Date;
  taxIdentificationNumber?: string;
}
