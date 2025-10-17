import { Component, inject } from '@angular/core';
import {
  CartDataResponse,
  CartService,
} from '../../core/services/cart.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IProduct } from '../../core/services/products.service';
import { ToastingService } from '../../shared/services/toasting.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  private route = inject(ActivatedRoute);
  private toastingService = inject(ToastingService);
  private cartService = inject(CartService);

  cartData!: CartDataResponse;
  cartProducts!: {
    count: number;
    _id: string;
    price: number;
    product: IProduct;
  }[];

  constructor() {
    this.cartData = this.route.snapshot.data['cartData'];
    this.cartProducts = this.cartData.data.products;
    this.cartService.$cartCount.next(this.cartData.numOfCartItems);
  }

  changeProductQuantity(e: any, val: number, productId: string) {
    let inputElement = e.parentElement.parentElement.children[0];
    let productQuantity = parseInt(inputElement.value);

    this.cartService
      .changeCount(productId, (productQuantity + val).toString())
      .subscribe({
        next: (res) => {
          this.cartData = res;
          this.cartProducts = res.data.products;
          this.cartService.$cartCount.next(res.numOfCartItems);
          this.toastingService.success(
            'The item has been successfully updated in your cart.',
            'Cart Updated!'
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

  deleteProduct(id: string) {
    this.cartService.deleteProduct(id).subscribe({
      next: (res) => {
        this.cartData = res;
        this.cartProducts = res.data.products;
        this.cartService.$cartCount.next(res.numOfCartItems);
        this.toastingService.success(
          'The item has been successfully removed from your cart.',
          'Removed from Cart'
        );
      },
      error: (err) => {
        this.toastingService.error(
          'Couldn’t delete the item to your cart. Please check your connection and try again.',
          'Remove from Cart Failed'
        );
      },
    });
  }

  clearCart() {
    this.cartService.clearCart().subscribe({
      next: (res) => {
        this.cartData = res;
        this.cartProducts = res.data.products;
        this.cartService.$cartCount.next(res.numOfCartItems);
        this.toastingService.success(
          'Your cart is now empty. Feel free to continue shopping!',
          'Cart Cleared!'
        );
      },
      error: (err) => {
        this.toastingService.error(
          'We couldn’t clear your cart. Please check your connection and try again.',
          'Unable to Clear Cart'
        );
      },
    });
  }
}
