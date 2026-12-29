import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService, CreateOrder } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent implements OnInit {
cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  placingOrder = signal(false);
  error = signal<string | null>(null);

  orderForm: CreateOrder = { shippingAddress: '', paymentMethod: 'COD' };

  ngOnInit(): void {
    if (this.cartService.totalItems() === 0) this.router.navigate(['/cart']);
  }

  placeOrder(): void {
    if (!this.orderForm.shippingAddress.trim()) {
      this.error.set('Please enter address.'); return;
    }
    this.placingOrder.set(true);
    this.error.set(null);

    this.orderService.createOrder(this.orderForm).subscribe({
      next: (order) => {
        this.cartService.cart.set(null);
        this.router.navigate(['/order-success', order.id]);
      },
      error: (err) => {
        this.error.set(err.error?.message ?? 'Failed.');
        this.placingOrder.set(false);
      }
    });
  }
}