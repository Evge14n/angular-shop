import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
    selector: 'shop-checkout',
    standalone: true,
    imports: [RouterLink, CurrencyPipe],
    templateUrl: './checkout.component.html',
    styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
    cart = inject(CartService);
    step = 1;
    orderPlaced = false;

    placeOrder(): void {
        this.orderPlaced = true;
        this.cart.clearCart();
    }
}
