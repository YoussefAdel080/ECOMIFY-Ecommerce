import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../core/services/products.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-all-products',
  standalone: true,
  imports: [ProductCardComponent, ReactiveFormsModule],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllProductsComponent {
  private destroyRef = inject(DestroyRef);
  private route = inject(ActivatedRoute);

  products = signal<IProduct[]>([]);
  filteredProducts = signal<IProduct[]>([]);
  filter = new FormControl('');

  constructor() {
    this.products.set(this.route.snapshot.data['products'] ?? []);
    this.filteredProducts.set(this.products() ?? []);
  }

  ngOnInit(): void {
    this.filter.valueChanges
      .pipe(debounceTime(500), takeUntilDestroyed(this.destroyRef))
      .subscribe((val) => {
        this.filterProducts(val!);
      });
  }

  filterProducts(term: string) {
    if (!term) {
      this.filteredProducts.set(this.products() ?? []);
    } else {
      this.filteredProducts.set(
        this.products().filter((product) =>
          product.title.toLowerCase().includes(term.toLowerCase())
        )
      );
    }
  }
}
