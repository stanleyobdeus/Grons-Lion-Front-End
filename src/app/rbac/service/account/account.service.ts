import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

// Modèle User (tu peux l’adapter selon ton backend)
export interface UserRequest {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private http = inject(HttpClient);

  // ⚠️ Mets l’URL de ton backend (Spring Boot tourne sûrement sur localhost:8080)
  private apiUrl = 'http://localhost:7979/api/v1/account';

  // Création d’un utilisateur
  createUser(user: UserRequest, idFamer: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/create?idFamer=${idFamer}`, user, {
      responseType: 'text',
    });
  }

  // Récupération d’un utilisateur par ID
  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Récupération de tous les utilisateurs
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  // Suppression d’un utilisateur
  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
