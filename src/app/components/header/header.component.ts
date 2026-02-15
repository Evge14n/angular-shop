import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
    selector: 'shop-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <header class="header">
      <div class="header__container">
        <a routerLink="/" class="header__logo">
          <span class="header__logo-icon">🛍️</span>
          <span class="header__logo-text">Nova<span class="accent">Shop</span></span>
        </a>

        <nav class="header__nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="header__nav-link">
            Головна
          </a>
          <a routerLink="/catalog" routerLinkActive="active" class="header__nav-link">
            Каталог
          </a>
          <a routerLink="/about" routerLinkActive="active" class="header__nav-link">
            Про нас
          </a>
        </nav>

        <div class="header__actions">
          <div class="header__search">
            <input
              type="text"
              placeholder="Пошук товарів..."
              class="header__search-input"
              (input)="onSearch($event)"
            />
            <span class="header__search-icon">🔍</span>
          </div>

          <a routerLink="/wishlist" class="header__action-btn" title="Обране">
            <span class="icon">♡</span>
            @if (wishlist.count() > 0) {
              <span class="badge">{{ wishlist.count() }}</span>
            }
          </a>

          <button class="header__action-btn" (click)="cart.toggleCart()" title="Кошик">
            <span class="icon">🛒</span>
            @if (cart.totalItems() > 0) {
              <span class="badge">{{ cart.totalItems() }}</span>
            }
          </button>

          <button class="header__action-btn header__menu-btn" (click)="toggleMenu()" title="Меню">
            <span class="icon">☰</span>
          </button>
        </div>
      </div>

      @if (mobileMenuOpen) {
        <div class="header__mobile-menu" (click)="toggleMenu()">
          <nav class="header__mobile-nav">
            <a routerLink="/" class="header__mobile-link">🏠 Головна</a>
            <a routerLink="/catalog" class="header__mobile-link">📦 Каталог</a>
            <a routerLink="/about" class="header__mobile-link">ℹ️ Про нас</a>
            <a routerLink="/wishlist" class="header__mobile-link">♡ Обране</a>
          </nav>
        </div>
      }
    </header>
  `,
    styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      background: rgba(15, 15, 35, 0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      transition: all 0.3s ease;
    }
    .header__container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
      height: 72px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .header__logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      font-size: 1.5rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: -0.02em;
    }
    .header__logo-icon {
      font-size: 1.6rem;
    }
    .accent {
      background: linear-gradient(135deg, #6366f1, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .header__nav {
      display: flex;
      gap: 8px;
    }
    .header__nav-link {
      text-decoration: none;
      color: rgba(255,255,255,0.65);
      font-weight: 500;
      font-size: 0.95rem;
      padding: 8px 16px;
      border-radius: 10px;
      transition: all 0.2s ease;
    }
    .header__nav-link:hover, .header__nav-link.active {
      color: #fff;
      background: rgba(99, 102, 241, 0.12);
    }
    .header__actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .header__search {
      position: relative;
    }
    .header__search-input {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      padding: 10px 40px 10px 16px;
      color: #fff;
      font-size: 0.9rem;
      width: 220px;
      outline: none;
      transition: all 0.3s ease;
    }
    .header__search-input::placeholder {
      color: rgba(255,255,255,0.35);
    }
    .header__search-input:focus {
      border-color: rgba(99, 102, 241, 0.5);
      width: 280px;
      background: rgba(255,255,255,0.08);
    }
    .header__search-icon {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 0.85rem;
      pointer-events: none;
    }
    .header__action-btn {
      position: relative;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      color: #fff;
    }
    .header__action-btn:hover {
      background: rgba(99, 102, 241, 0.15);
      border-color: rgba(99, 102, 241, 0.3);
      transform: translateY(-1px);
    }
    .icon {
      font-size: 1.15rem;
    }
    .badge {
      position: absolute;
      top: -4px;
      right: -4px;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: #fff;
      font-size: 0.7rem;
      font-weight: 700;
      min-width: 20px;
      height: 20px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 5px;
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
    }
    .header__menu-btn {
      display: none;
    }
    .header__mobile-menu {
      position: fixed;
      inset: 72px 0 0 0;
      background: rgba(10, 10, 30, 0.95);
      backdrop-filter: blur(20px);
      z-index: 99;
      animation: slideDown 0.3s ease;
    }
    .header__mobile-nav {
      display: flex;
      flex-direction: column;
      padding: 24px;
      gap: 8px;
    }
    .header__mobile-link {
      text-decoration: none;
      color: rgba(255,255,255,0.8);
      font-size: 1.1rem;
      padding: 16px 20px;
      border-radius: 12px;
      background: rgba(255,255,255,0.04);
      transition: all 0.2s ease;
    }
    .header__mobile-link:hover {
      background: rgba(99, 102, 241, 0.12);
      color: #fff;
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 768px) {
      .header__nav, .header__search { display: none; }
      .header__menu-btn { display: flex; }
    }
  `]
})
export class HeaderComponent {
    cart = inject(CartService);
    wishlist = inject(WishlistService);
    mobileMenuOpen = false;

    toggleMenu(): void {
        this.mobileMenuOpen = !this.mobileMenuOpen;
    }

    onSearch(event: Event): void {
        const query = (event.target as HTMLInputElement).value;
        // Could emit event or use router
    }
}
