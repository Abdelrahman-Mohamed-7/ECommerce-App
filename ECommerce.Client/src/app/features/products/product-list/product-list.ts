import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router'; // ضيفنا دي
import { ToastrService } from 'ngx-toastr'; // ضيفنا دي
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { ImageService } from '../../../core/services/image.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';
import { Category } from '../../../core/models/category.model';
import { ProductQuery } from '../../../core/models/product-query.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // ضيفنا RouterLink
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private cartService = inject(CartService);
  private toastr = inject(ToastrService); // ضيفنا دي
  imageService = inject(ImageService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  loading = signal(false);

  searchTerm = '';
  selectedCategoryId: number | undefined = undefined;
  sortBy = 'id';
  sortOrder: 'asc' | 'desc' = 'asc';
  pageNumber = 1;
  pageSize = 8;
  totalCount = 0;
  totalPages = 0;

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({ 
      next: (data) => this.categories.set(data) 
    });
  }

  loadProducts(): void {
    this.loading.set(true);
    const query: ProductQuery = {
      searchTerm: this.searchTerm || undefined,
      categoryId: this.selectedCategoryId,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      pageNumber: this.pageNumber,
      pageSize: this.pageSize
    };

    this.productService.getProducts(query).subscribe({
      next: (result) => {
        this.products.set(result.items);
        this.totalCount = result.totalCount;
        this.totalPages = result.totalPages;
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  onSearch(): void { this.pageNumber = 1; this.loadProducts(); }
  
  onCategoryChange(): void { this.pageNumber = 1; this.loadProducts(); }
  
  onSortChange(): void { this.pageNumber = 1; this.loadProducts(); }
  
  onPageChange(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.pageNumber = page;
    this.loadProducts();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategoryId = undefined;
    this.sortBy = 'id';
    this.sortOrder = 'asc';
    this.pageNumber = 1;
    this.loadProducts();
  }

  // تم تعديل الدالة عشان تستخدم Toastr بدل الـ alert
  addToCart(productId: number): void {
    this.cartService.addToCart(productId, 1).subscribe({
      next: () => this.toastr.success('Added to cart successfully!', 'Success'),
      error: (err) => this.toastr.error(err.error?.message ?? 'Failed to add to cart', 'Error')
    });
  }

  get pages(): number[] { return Array.from({ length: this.totalPages }, (_, i) => i + 1); }
}