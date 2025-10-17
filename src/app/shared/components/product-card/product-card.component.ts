import { Component, inject, input } from '@angular/core';
import { IProduct } from '../../../core/services/products.service';
import { RatingDirective } from '../../../shared/directives/rating.directive';
import { WishlistService } from '../../../core/services/wishlist.service';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { ToastingService } from '../../services/toasting.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, RatingDirective, NgClass],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  private toastingService = inject(ToastingService);
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);

  product = input<IProduct>();
  inWishlist!: boolean;

  ngOnInit(): void {
    this.wishlistService.$wishlistProducts.subscribe(
      (res) => (this.inWishlist = res.includes(this.product()?._id as string))
    );
  }

  toggleWishlist() {
    if (!this.inWishlist) {
      this.wishlistService
        .addToWishlist(this.product()?._id as string)
        .subscribe({
          next: (res) => {
            this.wishlistService.$wishlistCount.next(res.data.length);
            this.wishlistService.$wishlistProducts.next(res.data);
            this.toastingService.success(
              'This item is now saved in your wishlist for later.',
              'Added to Wishlist!'
            );
          },
          error: (err) => {
            this.toastingService.error(
              'There was an issue adding the item. Check your connection and try again.',
              'Add to Wishlist Failed'
            );
          },
        });
    } else {
      this.wishlistService
        .removeFromWishlist(this.product()?._id as string)
        .subscribe({
          next: (res) => {
            this.wishlistService.$wishlistCount.next(res.data.length);
            this.wishlistService.$wishlistProducts.next(res.data);
            this.toastingService.success(
              'This item is no longer in your wishlist.',
              'Removed from Wishlist'
            );
          },
          error: (err) => {
            this.toastingService.error(
              'There was an issue removing the item. Check your connection and try again.',
              'Remove from Wishlist Failed'
            );
          },
        });
    }
  }

  addToCart() {
    this.cartService.addCart(this.product()?._id as string).subscribe({
      next: (res) => {
        this.cartService.$cartCount.next(res.numOfCartItems);
        this.toastingService.success(
          'The item has been successfully added to your cart.',
          'Added to Cart!'
        );
      },
      error: (err) => {
        this.toastingService.error(
          'Couldn’t add the item to your cart. Please check your connection and try again.',
          'Add to Cart Failed'
        );
      },
    });
  }
}
