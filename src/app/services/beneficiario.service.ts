import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beneficiario } from '../models/beneficiario.model';

@Injectable({
  providedIn: 'root'
})
export class BeneficiarioService {

  // URL corregida según tu captura
  private apiUrl = 'http://localhost:5199/api/Beneficiarios';

  constructor(private http: HttpClient) { }

  // GET (Todos)
  getAllBeneficiarios(): Observable<Beneficiario[]> {
    return this.http.get<Beneficiario[]>(this.apiUrl);
  }

  // GET (Por DNI)
  getBeneficiarioByDni(dni: string): Observable<Beneficiario> {
    return this.http.get<Beneficiario>(`${this.apiUrl}/${dni}`);
  }

  // POST (Crear)
  createBeneficiario(beneficiario: Beneficiario): Observable<Beneficiario> {
    return this.http.post<Beneficiario>(this.apiUrl, beneficiario);
  }

  // PUT (Actualizar)
  updateBeneficiario(dni: string, beneficiario: Beneficiario): Observable<any> {
    return this.http.put(`${this.apiUrl}/${dni}`, beneficiario);
  }

  // DELETE (Eliminar)
  deleteBeneficiario(dni: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${dni}`);
  }
}