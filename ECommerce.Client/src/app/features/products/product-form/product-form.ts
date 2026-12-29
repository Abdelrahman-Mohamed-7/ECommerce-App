import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { ImageService } from '../../../core/services/image.service';
import { Category } from '../../../core/models/category.model';
import { CreateProduct } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-form.html'
})
export class ProductFormComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private imageService = inject(ImageService);
  private router = inject(Router);

  categories = signal<Category[]>([]);
  uploading = signal(false);
  saving = signal(false);
  previewUrl = signal<string | null>(null);
  error = signal<string | null>(null);

  form: CreateProduct = { name: '', description: '', price: 0, stockQuantity: 0, categoryId: 1, imageUrl: '' };

  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({ next: (data) => this.categories.set(data) });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    this.uploading.set(true);
    this.imageService.uploadImage(input.files[0]).subscribe({
      next: (res) => {
        this.form.imageUrl = res.imageUrl;
        this.previewUrl.set(this.imageService.getFullImageUrl(res.imageUrl));
        this.uploading.set(false);
      },
      error: () => this.uploading.set(false)
    });
  }

  save(): void {
    this.saving.set(true);
    this.productService.createProduct(this.form).subscribe({
      next: () => { this.saving.set(false); this.router.navigate(['/products']); },
      error: (err) => { this.error.set(err.error?.message ?? 'Error'); this.saving.set(false); }
    });
  }
}