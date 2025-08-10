import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CageCreateFormDto, CageDto, CagePage } from './cage.model';

@Injectable({ providedIn: 'root' })
export class CageService {
  private readonly baseUrl = 'http://localhost:7979';
  private readonly http = inject(HttpClient);

  getCages(page: number, size: number): Observable<CagePage> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<CagePage>(`${this.baseUrl}/api/v1/cage/paginated`, { params });
  }

  save(dto: CageCreateFormDto, file?: File): Observable<CageDto> {
    const formData = new FormData();
    formData.append(
      'cageCreateDto',
      new Blob([JSON.stringify(dto)], { type: 'application/json' })
    );
    if (file) {
      formData.append('fileCage', file);
    }
    return this.http.post<CageDto>(`${this.baseUrl}/api/v1/cage`, formData);
  }
}
