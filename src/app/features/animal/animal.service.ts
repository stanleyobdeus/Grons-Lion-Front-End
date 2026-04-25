import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AnimalBreedingDto, AnimalDto, AnimalPage } from './animal.model';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  private readonly http = inject(HttpClient);
  private readonly base = 'http://localhost:7979/api/v1/animal';

  save(formData: FormData): Observable<AnimalDto> {
    return this.http.post<AnimalDto>(this.base, formData);
  }

  getAnimals(page = 0, size = 10): Observable<AnimalPage> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<AnimalPage>(`${this.base}/paginated`, { params });
  }

  getAvailableAnimals(): Observable<AnimalBreedingDto[]> {
    return this.http.get<AnimalBreedingDto[]>(`${this.base}/available`);
  }

  coupling(maleId: string, femaleId: string, nbrJours: number): Observable<void> {
    return this.http.post<void>(
      `${this.base}/coupling/${maleId}/${femaleId}/${nbrJours}`,
      null
    );
  }
}
