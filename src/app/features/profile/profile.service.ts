import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserProfileDto } from './profile.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly baseUrl = 'http://localhost:7979';
  private readonly http = inject(HttpClient);

  getProfile(username: string): Observable<UserProfileDto> {
    const params = new HttpParams().set('username', username);
    return this.http.get<UserProfileDto>(`${this.baseUrl}/api/v1/account/profile`, { params });
  }
}
