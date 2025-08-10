import { AdressDto, ImageDto } from 'src/app/shared/models/famer/registration-famer.model';

export interface FamerInfoDto {
  id: string;
  name: string;
  description?: string;
  address?: AdressDto;
}

export interface UserProfileDto {
  keycloakId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  sexe?: string;
  numeroIdentite?: string;
  active: boolean;
  workerId?: string;
  photo?: ImageDto | null;
  address?: AdressDto | null;
  famer?: FamerInfoDto | null;
}
