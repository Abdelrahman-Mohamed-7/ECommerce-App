import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/images`;

  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ imageUrl: string }>(`${this.apiUrl}/upload`, formData);
  }

  getFullImageUrl(relativeUrl?: string): string {
    if (!relativeUrl) return 'https://via.placeholder.com/300x200?text=No+Image';
    if (relativeUrl.startsWith('http')) return relativeUrl;
    return `${environment.baseUrl}${relativeUrl}`;
  }
}