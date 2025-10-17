import { Component, inject } from '@angular/core';
import { ImageGalleryComponent } from '../../shared/components/image-gallery/image-gallery.component';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../core/services/products.service';
import { RatingDirective } from '../../shared/directives/rating.directive';
import { WishlistService } from '../../core/services/wishlist.service';
import { NgClass } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { ToastingService } from '../../shared/services/toasting.service';

@Component({
  selector: 'app-single-product',
  standalone: true,
  imports: [ImageGalleryComponent, RatingDirective, NgClass],
  templateUrl: './single-product.component.html',
  styleUrl: './single-product.component.css',
})
export class SingleProductComponent {
  private route = inject(ActivatedRoute);
  private toasting = inject(ToastingService);
  private wishlistService = inject(WishlistService);
  private cartService = inject(CartService);

  product!: IProduct;
  inWishlist = false;
  productCount = 0;

  constructor() {
    this.product = this.route.snapshot.data['product'];
  }

  ngOnInit(): void {
    this.wishlistService.$wishlistProducts.subscribe(
      (res) => (this.inWishlist = res.includes(this.product._id))
    );
  }

  toggleWishlist() {
    if (!this.inWishlist) {
      this.wishlistService.addToWishlist(this.product._id).subscribe({
        next: (res: any) => {
          this.wishlistService.$wishlistCount.next(res.data.length);
          this.wishlistService.$wishlistProducts.next(res.data);
          this.toasting.success(
            'This item is now saved in your wishlist for later.',
            'Added to Wishlist!'
          );
        },
        error: (err) => {
          this.toasting.error(
            'There was an issue adding the item. Check your connection and try again.',
            'Add to Wishlist Failed'
          );
        },
      });
    } else {
      this.wishlistService.removeFromWishlist(this.product._id).subscribe({
        next: (res) => {
          this.wishlistService.$wishlistCount.next(res.data.length);
          this.wishlistService.$wishlistProducts.next(res.data);
          this.toasting.success(
            'This item is no longer in your wishlist.',
            'Removed from Wishlist'
          );
        },
        error: (err) => {
          this.toasting.error(
            'There was an issue removing the item. Check your connection and try again.',
            'Remove from Wishlist Failed'
          );
        },
      });
    }
  }

  changeProductCount(num: number) {
    if (this.productCount + num >= 0) {
      this.productCount += num;
    }
  }

  addToCart() {
    this.cartService.addCart(this.product._id).subscribe({
      next: (res) => {
        this.cartService.$cartCount.next(res.numOfCartItems);
        this.toasting.success(
          'The item has been successfully added to your cart.',
          'Added to Cart!'
        );
      },
      error: (err) => {
        this.toasting.error(
          'Couldn’t add the item to your cart. Please check your connection and try again.',
          'Add to Cart Failed'
        );
      },
    });
  }
}
