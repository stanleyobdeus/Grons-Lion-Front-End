import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  PageResponse,
  RegistrationFamerDto,
} from 'src/app/shared/models/famer/registration-famer.model';

@Injectable({
  providedIn: 'root',
})
export class RegistrationFamerService {
  private baseUrl = 'http://localhost:7979'; // adapte selon ton backend

  private http = inject(HttpClient);

  registerFamer(formData: FormData): Observable<any> {
    return this.http.post(
      'http://localhost:7979/api/v1/registration-famer',
      formData,
    );
  }

  getAllRegistrationFamer(): Observable<RegistrationFamerDto[]> {
    return this.http.get<RegistrationFamerDto[]>(
      this.baseUrl + '/api/v1/registration-famer',
    );
  }

  getAllRegistrationFamerPaginated(
    page: number,
    size: number,
  ): Observable<PageResponse<RegistrationFamerDto>> {
    const params = new HttpParams()
      .set('page', String(page))
      .set('size', String(size));

    return this.http.get<PageResponse<RegistrationFamerDto>>(
      `${this.baseUrl}/api/v1/registration-famer/paginated`,
      { params },
    );
  }

  valideRegistrationFamer(idFamer: string, status: string): Observable<string> {
    return this.http.post(
      `http://localhost:7979/api/v1/registration-famer/${idFamer}/${status}`,
      {},
      { responseType: 'text' },
    );
  }

  createOwnerAccount(formData: FormData): Observable<string> {
    return this.http.post(`${this.baseUrl}/api/v1/account/create-owner`, formData, {
      responseType: 'text',
    });
  }
}
