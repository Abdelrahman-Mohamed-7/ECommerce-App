import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container text-center my-5 py-5">
      <h1 class="display-4 text-success mb-4">🎉 Order Placed Successfully!</h1>
      <p class="lead mb-4">Thank you! Your order number is <strong>#{{ orderId }}</strong>.</p>
      <a routerLink="/products" class="btn btn-primary btn-lg">Continue Shopping</a>
    </div>
  `
})
export class OrderSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  orderId: string | null = '';
  ngOnInit() { this.orderId = this.route.snapshot.paramMap.get('id'); }
}