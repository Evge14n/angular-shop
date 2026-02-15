import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
    selector: 'shop-product-detail',
    standalone: true,
    imports: [RouterLink, CurrencyPipe, ProductCardComponent],
    templateUrl: './product-detail.component.html',
    styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private productService = inject(ProductService);
    cart = inject(CartService);
    wishlist = inject(WishlistService);

    product = signal<Product | undefined>(undefined);
    relatedProducts = signal<Product[]>([]);
    selectedColor = signal('');
    selectedSize = signal('');
    quantity = signal(1);

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = +params['id'];
            const p = this.productService.getProductById(id);
            this.product.set(p);
            if (p) {
                this.selectedColor.set(p.colors?.[0] || '');
                this.selectedSize.set(p.sizes?.[0] || '');
                this.relatedProducts.set(
                    this.productService.getProductsByCategory(p.category)
                        .filter(rp => rp.id !== p.id).slice(0, 4)
                );
            }
        });
    }

    addToCart(): void {
        const p = this.product();
        if (p) this.cart.addToCart(p, this.quantity());
    }

    increaseQty(): void { this.quantity.update(v => v + 1); }
    decreaseQty(): void { this.quantity.update(v => Math.max(1, v - 1)); }

    getDiscount(price: number, oldPrice: number): number {
        return Math.round((1 - price / oldPrice) * 100);
    }

    getCategoryLabel(cat: string): string {
        const map: Record<string, string> = { electronics: 'Електроніка', fashion: 'Одяг', accessories: 'Аксесуари' };
        return map[cat] || cat;
    }

    getStars(rating: number): string {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
    }
}
