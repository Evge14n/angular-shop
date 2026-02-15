import { Injectable, signal, computed, effect } from '@angular/core';
import { Product, CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
    private readonly _items = signal<CartItem[]>([]);
    private readonly _isOpen = signal(false);

    readonly items = this._items.asReadonly();
    readonly isOpen = this._isOpen.asReadonly();

    readonly totalItems = computed(() =>
        this._items().reduce((sum, item) => sum + item.quantity, 0)
    );

    readonly totalPrice = computed(() =>
        this._items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    );

    readonly totalDiscount = computed(() =>
        this._items().reduce((sum, item) => {
            const discount = item.product.oldPrice
                ? (item.product.oldPrice - item.product.price) * item.quantity
                : 0;
            return sum + discount;
        }, 0)
    );

    constructor() {
        const saved = localStorage.getItem('shop_cart');
        if (saved) {
            try {
                this._items.set(JSON.parse(saved));
            } catch { }
        }

        effect(() => {
            localStorage.setItem('shop_cart', JSON.stringify(this._items()));
        });
    }

    toggleCart(): void {
        this._isOpen.update(v => !v);
    }

    openCart(): void {
        this._isOpen.set(true);
    }

    closeCart(): void {
        this._isOpen.set(false);
    }

    addToCart(product: Product, quantity = 1): void {
        this._items.update(items => {
            const existing = items.find(i => i.product.id === product.id);
            if (existing) {
                return items.map(i =>
                    i.product.id === product.id
                        ? { ...i, quantity: i.quantity + quantity }
                        : i
                );
            }
            return [...items, { product, quantity }];
        });
    }

    removeFromCart(productId: number): void {
        this._items.update(items => items.filter(i => i.product.id !== productId));
    }

    updateQuantity(productId: number, quantity: number): void {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        this._items.update(items =>
            items.map(i =>
                i.product.id === productId ? { ...i, quantity } : i
            )
        );
    }

    clearCart(): void {
        this._items.set([]);
    }

    isInCart(productId: number): boolean {
        return this._items().some(i => i.product.id === productId);
    }
}
