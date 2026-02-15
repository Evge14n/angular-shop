import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
    selector: 'shop-wishlist',
    standalone: true,
    imports: [RouterLink, ProductCardComponent],
    template: `
    <div class="wishlist">
      <div class="container">
        <h1 class="title">♡ Обране</h1>
        @if (wishlist.items().length > 0) {
          <p class="subtitle">{{ wishlist.count() }} товарів у списку бажань</p>
          <div class="grid">
            @for (p of wishlist.items(); track p.id) {
              <shop-product-card [product]="p" />
            }
          </div>
        } @else {
          <div class="empty">
            <span>💝</span>
            <h2>Список бажань порожній</h2>
            <p>Додавайте товари, натискаючи на 🤍</p>
            <a routerLink="/catalog" class="btn">Перейти до каталогу</a>
          </div>
        }
      </div>
    </div>
  `,
    styles: [`
    .wishlist { padding: 96px 0 60px; }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
    .title { color: #fff; font-size: 2rem; font-weight: 800; margin: 0 0 8px; }
    .subtitle { color: rgba(255,255,255,.45); margin: 0 0 32px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
    .empty { text-align: center; padding: 100px 0; }
    .empty span { font-size: 3rem; display: block; margin-bottom: 16px; }
    .empty h2 { color: #fff; margin: 0 0 8px; }
    .empty p { color: rgba(255,255,255,.4); margin: 0 0 24px; }
    .btn { display: inline-block; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 14px; font-weight: 700; transition: all .3s; }
    .btn:hover { transform: translateY(-2px); }
    @media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }
  `]
})
export class WishlistComponent {
    wishlist = inject(WishlistService);
}
