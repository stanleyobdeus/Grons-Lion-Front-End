import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PageResponse } from 'src/app/shared/models/famer/registration-famer.model';
import { WorkerDto } from 'src/app/shared/models/worker/worker.model';

@Injectable({ providedIn: 'root' })
export class WorkerService {
  private baseUrl = 'http://localhost:7979';
  private http = inject(HttpClient);

  save(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/api/v1/worker`, formData);
  }

  getWorkersPaginated(page: number, size: number): Observable<PageResponse<WorkerDto>> {
    const params = new HttpParams()
      .set('page', String(page))
      .set('size', String(size));
    return this.http.get<PageResponse<WorkerDto>>(
      `${this.baseUrl}/api/v1/worker/paginated`,
      { params }
    );
  }

  deleteWorker(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/v1/worker/${id}`);
  }
}
