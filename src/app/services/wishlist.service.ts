import { Injectable, signal, computed, effect } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class WishlistService {
    private readonly _items = signal<Product[]>([]);

    readonly items = this._items.asReadonly();
    readonly count = computed(() => this._items().length);

    constructor() {
        const saved = localStorage.getItem('shop_wishlist');
        if (saved) {
            try {
                this._items.set(JSON.parse(saved));
            } catch { }
        }

        effect(() => {
            localStorage.setItem('shop_wishlist', JSON.stringify(this._items()));
        });
    }

    toggle(product: Product): void {
        if (this.isWished(product.id)) {
            this._items.update(items => items.filter(i => i.id !== product.id));
        } else {
            this._items.update(items => [...items, product]);
        }
    }

    isWished(productId: number): boolean {
        return this._items().some(i => i.id === productId);
    }
}
