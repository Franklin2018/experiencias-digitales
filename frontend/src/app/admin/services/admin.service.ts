import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SenderAdmin, PaginatedSendersResponse, SenderFilters, AdminSenderRole } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly apiUrl = '/admin/senders';

  constructor(private readonly http: HttpClient) {}

  getSenders(filters: SenderFilters = {}): Observable<PaginatedSendersResponse> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.status) {
      params = params.set('status', filters.status.toLowerCase());
    }
    if (filters.role) {
      params = params.set('role', filters.role.toLowerCase());
    }
    if (filters.page) {
      params = params.set('page', filters.page.toString());
    }
    if (filters.limit) {
      params = params.set('limit', filters.limit.toString());
    }

    return this.http.get<PaginatedSendersResponse>(this.apiUrl, { params });
  }

  activate(id: string): Observable<{ data: SenderAdmin }> {
    return this.http.patch<{ data: SenderAdmin }>(`${this.apiUrl}/${id}/activate`, {});
  }

  block(id: string): Observable<{ data: SenderAdmin }> {
    return this.http.patch<{ data: SenderAdmin }>(`${this.apiUrl}/${id}/block`, {});
  }

  changeRole(id: string, role: AdminSenderRole): Observable<{ data: SenderAdmin }> {
    return this.http.patch<{ data: SenderAdmin }>(`${this.apiUrl}/${id}/role`, { role });
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}