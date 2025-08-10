import { ImageDto, PageResponse } from '../../shared/models/famer/registration-famer.model';

export interface UserManagementDto {
  keycloakId: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  sexe?: string;
  active: boolean;
  photo?: ImageDto | null;
  famerName?: string;
  famerId?: string;
}

export type UserManagementPage = PageResponse<UserManagementDto>;
