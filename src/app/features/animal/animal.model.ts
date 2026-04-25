export interface AnimalCreateDto {
  code: string;
  typeAnimal: string;
  color_eyes: string;
  color_body: string;
  weight: string;
  height: string;
  age: string;
  description?: string;
  ispregnant: boolean;
  sexe: string;
  date_of_birthday?: string;
  id_cage: string;
  id_parent_mother?: string;
  id_parent_father?: string;
}

export interface AnimalDto {
  id: string;
  code: string;
  typeAnimal: string;
  color_eyes: string;
  color_body: string;
  weight: string;
  height: string;
  age: string;
  description?: string;
  ispregnant: boolean;
  sexe: string;
  date_of_birthday?: string;
  id_cage: string;
  cageNom?: string;
  id_parent_mother?: string;
  id_parent_father?: string;
  photoUrl?: string;
  createdAt?: string;
}

export interface AnimalBreedingDto {
  id: string;
  code: string;
  typeAnimal: string;
  sexe: string;
  image?: string;
}

export interface AnimalPage {
  content: AnimalDto[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
