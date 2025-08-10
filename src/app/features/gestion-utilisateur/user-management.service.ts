import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserManagementPage } from './user-management.model';

@Injectable({ providedIn: 'root' })
export class UserManagementService {
  private readonly baseUrl = 'http://localhost:7979';
  private readonly http = inject(HttpClient);

  getUsers(page: number, size: number): Observable<UserManagementPage> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<UserManagementPage>(
      `${this.baseUrl}/api/keycloak/users/all-with-photos`,
      { params },
    );
  }
}
