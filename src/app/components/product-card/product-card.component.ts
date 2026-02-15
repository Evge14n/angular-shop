import { Component, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { CurrencyPipe } from '@angular/common';

@Component({
    selector: 'shop-product-card',
    standalone: true,
    imports: [RouterLink, CurrencyPipe],
    template: `
    <div class="card" [class.out-of-stock]="!product().inStock">
      @if (product().badge) {
        <span class="card__badge">{{ product().badge }}</span>
      }

      <button class="card__wishlist" (click)="wishlist.toggle(product())"
              [class.active]="wishlist.isWished(product().id)">
        {{ wishlist.isWished(product().id) ? '❤️' : '🤍' }}
      </button>

      <a [routerLink]="['/product', product().id]" class="card__image-wrap">
        <img [src]="product().image" [alt]="product().name" class="card__image" loading="lazy" />
        <div class="card__overlay">
          <span>Детальніше →</span>
        </div>
      </a>

      <div class="card__body">
        <span class="card__category">{{ getCategoryLabel(product().category) }}</span>
        <a [routerLink]="['/product', product().id]" class="card__name">{{ product().name }}</a>

        <div class="card__rating">
          <span class="stars">{{ getStars(product().rating) }}</span>
          <span class="reviews">({{ product().reviews }})</span>
        </div>

        @if (product().colors && product().colors!.length > 0) {
          <div class="card__colors">
            @for (color of product().colors; track color) {
              <span class="card__color" [style.background]="color"></span>
            }
          </div>
        }

        <div class="card__footer">
          <div class="card__price">
            <span class="card__price-current">{{ product().price | currency:'UAH':'₴':'1.0-0' }}</span>
            @if (product().oldPrice) {
              <span class="card__price-old">{{ product().oldPrice | currency:'UAH':'₴':'1.0-0' }}</span>
            }
          </div>

          @if (product().inStock) {
            <button class="card__add-btn" (click)="addToCart()" [class.added]="cart.isInCart(product().id)">
              {{ cart.isInCart(product().id) ? '✓' : '+' }}
            </button>
          } @else {
            <span class="card__sold-out">Немає</span>
          }
        </div>
      </div>
    </div>
  `,
    styles: [`
    .card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 20px;
      overflow: hidden;
      position: relative;
      transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .card:hover {
      transform: translateY(-6px);
      border-color: rgba(99, 102, 241, 0.25);
      box-shadow: 0 20px 60px rgba(99, 102, 241, 0.1);
    }
    .card.out-of-stock {
      opacity: 0.6;
    }
    .card__badge {
      position: absolute;
      top: 16px;
      left: 16px;
      z-index: 2;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: #fff;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 5px 14px;
      border-radius: 20px;
      letter-spacing: 0.03em;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
    }
    .card__wishlist {
      position: absolute;
      top: 16px;
      right: 16px;
      z-index: 2;
      background: rgba(15, 15, 35, 0.6);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 50%;
      width: 38px;
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1rem;
      transition: all 0.2s ease;
    }
    .card__wishlist:hover {
      transform: scale(1.1);
      background: rgba(15, 15, 35, 0.8);
    }
    .card__image-wrap {
      display: block;
      position: relative;
      aspect-ratio: 1;
      overflow: hidden;
    }
    .card__image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .card:hover .card__image {
      transform: scale(1.08);
    }
    .card__overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(10,10,30,0.7), transparent 50%);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 20px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .card:hover .card__overlay {
      opacity: 1;
    }
    .card__overlay span {
      color: #fff;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 8px 20px;
      background: rgba(99, 102, 241, 0.3);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .card__body {
      padding: 20px;
    }
    .card__category {
      color: rgba(168,85,247,0.8);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
    }
    .card__name {
      display: block;
      color: #fff;
      font-size: 1.05rem;
      font-weight: 600;
      text-decoration: none;
      margin: 8px 0;
      line-height: 1.3;
      transition: color 0.2s ease;
    }
    .card__name:hover {
      color: #a855f7;
    }
    .card__rating {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 10px;
    }
    .stars {
      font-size: 0.85rem;
      letter-spacing: 1px;
    }
    .reviews {
      color: rgba(255,255,255,0.4);
      font-size: 0.8rem;
    }
    .card__colors {
      display: flex;
      gap: 6px;
      margin-bottom: 12px;
    }
    .card__color {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 2px solid rgba(255,255,255,0.15);
      transition: transform 0.2s ease;
    }
    .card__color:hover {
      transform: scale(1.2);
    }
    .card__footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .card__price {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .card__price-current {
      color: #fff;
      font-size: 1.25rem;
      font-weight: 700;
    }
    .card__price-old {
      color: rgba(255,255,255,0.35);
      font-size: 0.85rem;
      text-decoration: line-through;
    }
    .card__add-btn {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      border: none;
      color: #fff;
      font-size: 1.3rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.25);
    }
    .card__add-btn:hover {
      transform: scale(1.08);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
    }
    .card__add-btn.added {
      background: linear-gradient(135deg, #10b981, #059669);
      box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
    }
    .card__sold-out {
      color: rgba(255,255,255,0.3);
      font-size: 0.8rem;
      font-weight: 500;
    }
  `]
})
export class ProductCardComponent {
    product = input.required<Product>();
    cart = inject(CartService);
    wishlist = inject(WishlistService);

    addToCart(): void {
        this.cart.addToCart(this.product());
    }

    getCategoryLabel(cat: string): string {
        const map: Record<string, string> = {
            electronics: 'Електроніка',
            fashion: 'Одяг',
            accessories: 'Аксесуари'
        };
        return map[cat] || cat;
    }

    getStars(rating: number): string {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
    }
}
