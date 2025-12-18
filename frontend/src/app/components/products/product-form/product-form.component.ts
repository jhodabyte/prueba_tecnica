import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ProductService } from "../../../services/product.service";
import { Product } from "../../../models/product.model";

@Component({
  selector: "app-product-form",
  templateUrl: "./product-form.component.html",
  styleUrls: ["./product-form.component.css"],
})
export class ProductFormComponent implements OnInit {
  @Input() product: Product | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Product>();

  productForm: FormGroup;
  errorMessage: string = "";
  loading: boolean = false;
  precioDisplayValue: string = "";

  constructor(private fb: FormBuilder, private productService: ProductService) {
    this.productForm = this.fb.group({
      nombre: ["", [Validators.required]],
      descripcion: ["", [Validators.required]],
      precio: [0, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    if (this.product) {
      this.productForm.patchValue({
        nombre: this.product.nombre,
        descripcion: this.product.descripcion,
        precio: this.product.precio,
      });
      this.precioDisplayValue = this.product.precio
        .toString()
        .replace(".", ",");
    } else {
      this.precioDisplayValue = "0";
    }
  }

  handlePrecioInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;

    value = value.replace(/[^0-9,.]/g, "");

    const commaIndex = value.indexOf(",");
    const dotIndex = value.indexOf(".");

    if (commaIndex !== -1 && dotIndex !== -1) {
      if (commaIndex < dotIndex) {
        value = value.replace(".", "");
      } else {
        value = value.replace(",", "");
      }
    }

    this.precioDisplayValue = value;

    const numericValue = parseFloat(value.replace(",", "."));
    if (!isNaN(numericValue) && numericValue >= 0) {
      this.productForm.patchValue(
        { precio: numericValue },
        { emitEvent: false }
      );
      this.productForm.get("precio")?.updateValueAndValidity();
    } else if (value === "" || value === ",") {
      this.productForm.patchValue({ precio: 0 }, { emitEvent: false });
      this.productForm.get("precio")?.updateValueAndValidity();
    } else {
      this.productForm.get("precio")?.setErrors({ invalid: true });
      this.productForm.get("precio")?.updateValueAndValidity();
    }
  }

  handleSubmit(event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const precioNumeric = parseFloat(this.precioDisplayValue.replace(",", "."));
    if (isNaN(precioNumeric) || precioNumeric < 0) {
      this.productForm.get("precio")?.setErrors({ invalid: true });
      this.productForm.get("precio")?.markAsTouched();
      this.errorMessage =
        "El precio debe ser un número válido mayor o igual a 0";
      return;
    }

    this.productForm.patchValue({ precio: precioNumeric });

    if (this.productForm.valid) {
      this.loading = true;
      this.errorMessage = "";
      const formValue = { ...this.productForm.value };

      if (this.product) {
        this.productService.update(this.product.id, formValue).subscribe({
          next: (updatedProduct) => {
            this.loading = false;
            this.submit.emit(updatedProduct);
          },
          error: (error: any) => {
            this.errorMessage =
              error.error?.message || "Error al actualizar el producto";
            this.loading = false;
          },
        });
      } else {
        this.productService.create(formValue).subscribe({
          next: (newProduct) => {
            this.loading = false;
            this.submit.emit(newProduct);
          },
          error: (error: any) => {
            this.errorMessage =
              error.error?.message || "Error al crear el producto";
            this.loading = false;
          },
        });
      }
    }
  }

  handleClose(): void {
    this.close.emit();
  }
}
