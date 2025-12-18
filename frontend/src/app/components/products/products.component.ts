import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  showForm: boolean = false;
  editingProduct: Product | null = null;
  loading: boolean = false;

  constructor(
    private productService: ProductService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  handleCreate(): void {
    this.editingProduct = null;
    this.showForm = true;
  }

  handleEdit(product: Product): void {
    this.editingProduct = product;
    this.showForm = true;
  }

  handleDelete(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.productService.delete(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error: any) => {
          console.error('Error deleting product:', error);
        }
      });
    }
  }

  handleFormClose(): void {
    this.showForm = false;
    this.editingProduct = null;
  }

  handleFormSubmit(product: Product): void {
    if (!product || !product.id || (product as any)?.isTrusted) {
      return;
    }
    if (this.editingProduct) {
      const index = this.products.findIndex(p => p.id === product.id);
      if (index !== -1) {
        this.products[index] = product;
      } else {
        this.loadProducts();
      }
    } else {
      this.products.unshift(product);
    }
    this.handleFormClose();
  }

  handleLogout(): void {
    this.authService.logout();
  }
}

