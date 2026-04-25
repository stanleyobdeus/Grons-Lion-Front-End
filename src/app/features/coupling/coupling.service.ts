import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CouplingPage } from './coupling.model';

@Injectable({ providedIn: 'root' })
export class CouplingService {
  private readonly http = inject(HttpClient);
  private readonly base = 'http://localhost:7979/api/v1/coupling';

  getCouplings(page = 0, size = 10): Observable<CouplingPage> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<CouplingPage>(`${this.base}/paginated`, { params });
  }
}
