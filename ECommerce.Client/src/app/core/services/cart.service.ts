import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/cart`;

  cart = signal<Cart | null>(null);
  totalItems = computed(() => this.cart()?.totalItems ?? 0);
  total = computed(() => this.cart()?.total ?? 0);

  loadCart(): void {
    this.http.get<Cart>(this.apiUrl).subscribe({
      next: (cart) => this.cart.set(cart)
    });
  }

  addToCart(productId: number, quantity: number = 1): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/items`, { productId, quantity })
      .pipe(tap(cart => this.cart.set(cart)));
  }

  updateItem(itemId: number, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.apiUrl}/items/${itemId}`, { quantity })
      .pipe(tap(cart => this.cart.set(cart)));
  }

  removeItem(itemId: number): Observable<Cart> {
    return this.http.delete<Cart>(`${this.apiUrl}/items/${itemId}`)
      .pipe(tap(cart => this.cart.set(cart)));
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(this.apiUrl)
      .pipe(tap(() => this.cart.set(null)));
  }
}