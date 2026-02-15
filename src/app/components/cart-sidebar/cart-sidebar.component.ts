import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
    selector: 'shop-cart-sidebar',
    standalone: true,
    imports: [RouterLink, CurrencyPipe],
    template: `
    @if (cart.isOpen()) {
      <div class="backdrop" (click)="cart.closeCart()"></div>
      <aside class="sidebar">
        <div class="sidebar__header">
          <h3 class="sidebar__title">
            🛒 Кошик
            <span class="sidebar__count">({{ cart.totalItems() }})</span>
          </h3>
          <button class="sidebar__close" (click)="cart.closeCart()">✕</button>
        </div>

        <div class="sidebar__body">
          @if (cart.items().length === 0) {
            <div class="sidebar__empty">
              <span class="sidebar__empty-icon">🛍️</span>
              <p>Кошик порожній</p>
              <span class="sidebar__empty-sub">Додайте товари з каталогу</span>
            </div>
          } @else {
            @for (item of cart.items(); track item.product.id) {
              <div class="cart-item">
                <img [src]="item.product.image" [alt]="item.product.name" class="cart-item__img" />
                <div class="cart-item__info">
                  <span class="cart-item__name">{{ item.product.name }}</span>
                  <span class="cart-item__price">{{ item.product.price | currency:'UAH':'₴':'1.0-0' }}</span>
                  <div class="cart-item__controls">
                    <button class="qty-btn" (click)="cart.updateQuantity(item.product.id, item.quantity - 1)">−</button>
                    <span class="qty">{{ item.quantity }}</span>
                    <button class="qty-btn" (click)="cart.updateQuantity(item.product.id, item.quantity + 1)">+</button>
                    <button class="remove-btn" (click)="cart.removeFromCart(item.product.id)">🗑️</button>
                  </div>
                </div>
              </div>
            }
          }
        </div>

        @if (cart.items().length > 0) {
          <div class="sidebar__footer">
            @if (cart.totalDiscount() > 0) {
              <div class="sidebar__row">
                <span>Знижка:</span>
                <span class="sidebar__discount">−{{ cart.totalDiscount() | currency:'UAH':'₴':'1.0-0' }}</span>
              </div>
            }
            <div class="sidebar__row sidebar__total">
              <span>Разом:</span>
              <span>{{ cart.totalPrice() | currency:'UAH':'₴':'1.0-0' }}</span>
            </div>
            <a routerLink="/checkout" class="sidebar__checkout-btn" (click)="cart.closeCart()">
              Оформити замовлення
            </a>
            <button class="sidebar__clear-btn" (click)="cart.clearCart()">Очистити кошик</button>
          </div>
        }
      </aside>
    }
  `,
    styles: [`
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      z-index: 200;
      animation: fadeIn 0.3s ease;
    }
    .sidebar {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 420px;
      max-width: 90vw;
      background: rgba(18, 18, 40, 0.98);
      backdrop-filter: blur(20px);
      border-left: 1px solid rgba(255,255,255,0.06);
      z-index: 201;
      display: flex;
      flex-direction: column;
      animation: slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .sidebar__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 24px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .sidebar__title {
      color: #fff;
      font-size: 1.2rem;
      font-weight: 700;
      margin: 0;
    }
    .sidebar__count {
      color: rgba(255,255,255,0.4);
      font-weight: 400;
    }
    .sidebar__close {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px;
      width: 38px;
      height: 38px;
      color: #fff;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .sidebar__close:hover {
      background: rgba(239, 68, 68, 0.2);
      border-color: rgba(239, 68, 68, 0.3);
    }
    .sidebar__body {
      flex: 1;
      overflow-y: auto;
      padding: 16px 24px;
    }
    .sidebar__empty {
      text-align: center;
      padding: 60px 20px;
    }
    .sidebar__empty-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 16px;
    }
    .sidebar__empty p {
      color: #fff;
      font-size: 1.1rem;
      font-weight: 600;
      margin: 0 0 8px;
    }
    .sidebar__empty-sub {
      color: rgba(255,255,255,0.4);
      font-size: 0.9rem;
    }
    .cart-item {
      display: flex;
      gap: 14px;
      padding: 16px 0;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .cart-item__img {
      width: 80px;
      height: 80px;
      border-radius: 12px;
      object-fit: cover;
    }
    .cart-item__info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .cart-item__name {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 600;
      line-height: 1.3;
    }
    .cart-item__price {
      color: #a855f7;
      font-weight: 700;
      font-size: 0.95rem;
    }
    .cart-item__controls {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: auto;
    }
    .qty-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      color: #fff;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .qty-btn:hover {
      background: rgba(99, 102, 241, 0.15);
    }
    .qty {
      color: #fff;
      font-weight: 600;
      min-width: 24px;
      text-align: center;
    }
    .remove-btn {
      margin-left: auto;
      background: none;
      border: none;
      font-size: 0.9rem;
      cursor: pointer;
      opacity: 0.5;
      transition: opacity 0.2s;
    }
    .remove-btn:hover {
      opacity: 1;
    }
    .sidebar__footer {
      padding: 24px;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .sidebar__row {
      display: flex;
      justify-content: space-between;
      color: rgba(255,255,255,0.6);
      font-size: 0.95rem;
      margin-bottom: 8px;
    }
    .sidebar__discount {
      color: #10b981;
      font-weight: 600;
    }
    .sidebar__total {
      color: #fff;
      font-size: 1.15rem;
      font-weight: 700;
      margin-bottom: 16px;
      padding-top: 12px;
      border-top: 1px solid rgba(255,255,255,0.08);
    }
    .sidebar__checkout-btn {
      display: block;
      width: 100%;
      text-align: center;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: #fff;
      text-decoration: none;
      padding: 14px;
      border-radius: 14px;
      font-weight: 700;
      font-size: 1rem;
      transition: all 0.2s ease;
      box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3);
    }
    .sidebar__checkout-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(99, 102, 241, 0.4);
    }
    .sidebar__clear-btn {
      display: block;
      width: 100%;
      background: none;
      border: none;
      color: rgba(255,255,255,0.35);
      padding: 12px;
      cursor: pointer;
      font-size: 0.85rem;
      transition: color 0.2s;
    }
    .sidebar__clear-btn:hover {
      color: #ef4444;
    }
  `]
})
export class CartSidebarComponent {
    cart = inject(CartService);
}
