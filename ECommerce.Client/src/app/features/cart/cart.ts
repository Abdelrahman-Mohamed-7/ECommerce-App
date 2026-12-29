import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ImageService } from '../../core/services/image.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  cartService = inject(CartService);
  imageService = inject(ImageService);

  ngOnInit(): void { this.cartService.loadCart(); }

  updateQuantity(itemId: number, quantity: number): void {
    if (quantity < 1) return;
    this.cartService.updateItem(itemId, quantity).subscribe();
  }

  removeItem(itemId: number): void {
    if (confirm('Remove this item?')) this.cartService.removeItem(itemId).subscribe();
  }

  clearCart(): void {
    if (confirm('Clear entire cart?')) this.cartService.clearCart().subscribe();
  }
}