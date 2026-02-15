import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'shop-footer',
    standalone: true,
    imports: [RouterLink],
    template: `
    <footer class="footer">
      <div class="footer__container">
        <div class="footer__grid">
          <div class="footer__brand">
            <span class="footer__logo">🛍️ Nova<span class="accent">Shop</span></span>
            <p class="footer__desc">Сучасний інтернет-магазин з найкращими товарами за найкращими цінами. Якість, стиль, технології.</p>
            <div class="footer__socials">
              <a href="#" class="footer__social">📘</a>
              <a href="#" class="footer__social">📷</a>
              <a href="#" class="footer__social">🐦</a>
              <a href="#" class="footer__social">▶️</a>
            </div>
          </div>

          <div class="footer__links">
            <h4>Навігація</h4>
            <a routerLink="/">Головна</a>
            <a routerLink="/catalog">Каталог</a>
            <a routerLink="/about">Про нас</a>
          </div>

          <div class="footer__links">
            <h4>Категорії</h4>
            <a routerLink="/catalog" [queryParams]="{category: 'electronics'}">Електроніка</a>
            <a routerLink="/catalog" [queryParams]="{category: 'fashion'}">Одяг та взуття</a>
            <a routerLink="/catalog" [queryParams]="{category: 'accessories'}">Аксесуари</a>
          </div>

          <div class="footer__links">
            <h4>Контакти</h4>
            <span>📞 +380 (99) 123-45-67</span>
            <span>✉️ info&#64;novashop.ua</span>
            <span>📍 Київ, Україна</span>
          </div>
        </div>

        <div class="footer__bottom">
          <span>© 2026 NovaShop. Усі права захищені.</span>
          <span>Розроблено з ❤️ в Україні</span>
        </div>
      </div>
    </footer>
  `,
    styles: [`
    .footer {
      background: rgba(10, 10, 28, 0.95);
      border-top: 1px solid rgba(255,255,255,0.04);
      padding: 60px 0 0;
      margin-top: 80px;
    }
    .footer__container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .footer__grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 40px;
      padding-bottom: 40px;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .footer__logo {
      font-size: 1.4rem;
      font-weight: 800;
      color: #fff;
    }
    .accent {
      background: linear-gradient(135deg, #6366f1, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .footer__desc {
      color: rgba(255,255,255,0.45);
      font-size: 0.9rem;
      line-height: 1.6;
      margin: 16px 0;
    }
    .footer__socials {
      display: flex;
      gap: 10px;
    }
    .footer__social {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      font-size: 1rem;
      transition: all 0.2s ease;
    }
    .footer__social:hover {
      background: rgba(99, 102, 241, 0.15);
      border-color: rgba(99, 102, 241, 0.3);
      transform: translateY(-2px);
    }
    .footer__links {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .footer__links h4 {
      color: #fff;
      font-size: 1rem;
      font-weight: 700;
      margin: 0 0 8px;
    }
    .footer__links a, .footer__links span {
      color: rgba(255,255,255,0.45);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .footer__links a:hover {
      color: #a855f7;
    }
    .footer__bottom {
      display: flex;
      justify-content: space-between;
      padding: 24px 0;
      color: rgba(255,255,255,0.25);
      font-size: 0.85rem;
    }
    @media (max-width: 768px) {
      .footer__grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      .footer__bottom {
        flex-direction: column;
        gap: 8px;
        text-align: center;
      }
    }
  `]
})
export class FooterComponent { }
