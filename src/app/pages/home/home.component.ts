import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
    selector: 'shop-home',
    standalone: true,
    imports: [RouterLink, ProductCardComponent],
    template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero__bg">
        <div class="hero__orb hero__orb--1"></div>
        <div class="hero__orb hero__orb--2"></div>
        <div class="hero__orb hero__orb--3"></div>
      </div>
      <div class="hero__content">
        <div class="hero__badge">✨ Новий сезон — нові можливості</div>
        <h1 class="hero__title">
          Відкрийте світ<br />
          <span class="hero__gradient">преміальних</span> товарів
        </h1>
        <p class="hero__subtitle">
          Від електроніки до стильних аксесуарів — знаходьте, обирайте
          та насолоджуйтесь якістю з безкоштовною доставкою по Україні
        </p>
        <div class="hero__actions">
          <a routerLink="/catalog" class="hero__btn hero__btn--primary">
            Перейти до каталогу →
          </a>
          <a routerLink="/about" class="hero__btn hero__btn--secondary">
            Дізнатися більше
          </a>
        </div>
        <div class="hero__stats">
          <div class="hero__stat">
            <span class="hero__stat-number">10K+</span>
            <span class="hero__stat-label">Товарів</span>
          </div>
          <div class="hero__stat">
            <span class="hero__stat-number">50K+</span>
            <span class="hero__stat-label">Клієнтів</span>
          </div>
          <div class="hero__stat">
            <span class="hero__stat-number">4.9</span>
            <span class="hero__stat-label">Рейтинг</span>
          </div>
          <div class="hero__stat">
            <span class="hero__stat-number">24/7</span>
            <span class="hero__stat-label">Підтримка</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="section">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">Популярні категорії</h2>
          <p class="section__subtitle">Знайдіть те, що вам потрібно</p>
        </div>
        <div class="categories">
          @for (cat of productService.categories(); track cat.id) {
            @if (cat.id !== 'all') {
              <a [routerLink]="['/catalog']" [queryParams]="{category: cat.id}" class="category-card">
                <span class="category-card__icon">{{ cat.icon }}</span>
                <span class="category-card__name">{{ cat.name }}</span>
                <span class="category-card__count">{{ cat.count }} товарів</span>
              </a>
            }
          }
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section">
      <div class="container">
        <div class="section__header">
          <h2 class="section__title">🔥 Хіти продажів</h2>
          <a routerLink="/catalog" class="section__link">Дивитись усі →</a>
        </div>
        <div class="products-grid">
          @for (product of productService.featuredProducts(); track product.id) {
            <shop-product-card [product]="product" />
          }
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="container">
        <div class="features">
          <div class="feature">
            <span class="feature__icon">🚚</span>
            <h3 class="feature__title">Безкоштовна доставка</h3>
            <p class="feature__desc">Для замовлень від ₴999 по всій Україні</p>
          </div>
          <div class="feature">
            <span class="feature__icon">🔒</span>
            <h3 class="feature__title">Безпечна оплата</h3>
            <p class="feature__desc">SSL шифрування та перевірені платіжні системи</p>
          </div>
          <div class="feature">
            <span class="feature__icon">🔄</span>
            <h3 class="feature__title">Повернення 30 днів</h3>
            <p class="feature__desc">Повне повернення коштів без питань</p>
          </div>
          <div class="feature">
            <span class="feature__icon">💬</span>
            <h3 class="feature__title">Підтримка 24/7</h3>
            <p class="feature__desc">Завжди на зв'язку через чат або телефон</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="section">
      <div class="container">
        <div class="newsletter">
          <div class="newsletter__content">
            <h2 class="newsletter__title">Підписка на знижки</h2>
            <p class="newsletter__desc">Отримуйте ексклюзивні пропозиції та знижки першими</p>
          </div>
          <div class="newsletter__form">
            <input type="email" placeholder="Ваш email" class="newsletter__input" />
            <button class="newsletter__btn">Підписатись</button>
          </div>
        </div>
      </div>
    </section>
  `,
    styles: [`
    /* Hero */
    .hero {
      position: relative;
      min-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 120px 24px 60px;
    }
    .hero__bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .hero__orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.3;
      animation: float 8s ease-in-out infinite;
    }
    .hero__orb--1 {
      width: 500px;
      height: 500px;
      background: #6366f1;
      top: -100px;
      right: -100px;
      animation-delay: 0s;
    }
    .hero__orb--2 {
      width: 400px;
      height: 400px;
      background: #a855f7;
      bottom: -80px;
      left: -50px;
      animation-delay: 2s;
    }
    .hero__orb--3 {
      width: 300px;
      height: 300px;
      background: #ec4899;
      top: 50%;
      left: 50%;
      animation-delay: 4s;
    }
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -30px) scale(1.05); }
      66% { transform: translate(-20px, 20px) scale(0.95); }
    }
    .hero__content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 800px;
    }
    .hero__badge {
      display: inline-block;
      background: rgba(99, 102, 241, 0.12);
      border: 1px solid rgba(99, 102, 241, 0.25);
      color: #a5b4fc;
      padding: 8px 20px;
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 24px;
      animation: fadeUp 0.6s ease;
    }
    .hero__title {
      font-size: 3.5rem;
      font-weight: 800;
      color: #fff;
      line-height: 1.1;
      margin: 0 0 24px;
      animation: fadeUp 0.6s ease 0.1s both;
    }
    .hero__gradient {
      background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero__subtitle {
      font-size: 1.15rem;
      color: rgba(255,255,255,0.55);
      line-height: 1.7;
      margin: 0 0 36px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
      animation: fadeUp 0.6s ease 0.2s both;
    }
    .hero__actions {
      display: flex;
      gap: 14px;
      justify-content: center;
      flex-wrap: wrap;
      animation: fadeUp 0.6s ease 0.3s both;
    }
    .hero__btn {
      padding: 14px 32px;
      border-radius: 14px;
      font-weight: 700;
      font-size: 1rem;
      text-decoration: none;
      transition: all 0.3s ease;
      cursor: pointer;
    }
    .hero__btn--primary {
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: #fff;
      box-shadow: 0 8px 30px rgba(99, 102, 241, 0.3);
    }
    .hero__btn--primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(99, 102, 241, 0.45);
    }
    .hero__btn--secondary {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      color: #fff;
    }
    .hero__btn--secondary:hover {
      background: rgba(255,255,255,0.1);
      transform: translateY(-2px);
    }
    .hero__stats {
      display: flex;
      gap: 40px;
      justify-content: center;
      margin-top: 60px;
      animation: fadeUp 0.6s ease 0.4s both;
    }
    .hero__stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .hero__stat-number {
      color: #fff;
      font-size: 1.6rem;
      font-weight: 800;
    }
    .hero__stat-label {
      color: rgba(255,255,255,0.4);
      font-size: 0.8rem;
      font-weight: 500;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Section */
    .section { padding: 40px 0; }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
    .section__header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 32px;
    }
    .section__title {
      color: #fff;
      font-size: 1.8rem;
      font-weight: 800;
      margin: 0;
    }
    .section__subtitle {
      color: rgba(255,255,255,0.45);
      font-size: 0.95rem;
    }
    .section__link {
      color: #a855f7;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
      transition: color 0.2s;
    }
    .section__link:hover { color: #c084fc; }

    /* Categories */
    .categories {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
    .category-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 32px 20px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 20px;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    .category-card:hover {
      background: rgba(99, 102, 241, 0.08);
      border-color: rgba(99, 102, 241, 0.2);
      transform: translateY(-4px);
    }
    .category-card__icon { font-size: 2.5rem; }
    .category-card__name {
      color: #fff;
      font-size: 1.05rem;
      font-weight: 700;
    }
    .category-card__count {
      color: rgba(255,255,255,0.4);
      font-size: 0.85rem;
    }

    /* Products Grid */
    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    /* Features */
    .features {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }
    .feature {
      text-align: center;
      padding: 40px 20px;
      background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.05);
      border-radius: 20px;
      transition: all 0.3s ease;
    }
    .feature:hover {
      background: rgba(255,255,255,0.04);
      transform: translateY(-4px);
    }
    .feature__icon {
      font-size: 2.5rem;
      display: block;
      margin-bottom: 16px;
    }
    .feature__title {
      color: #fff;
      font-size: 1rem;
      font-weight: 700;
      margin: 0 0 8px;
    }
    .feature__desc {
      color: rgba(255,255,255,0.4);
      font-size: 0.85rem;
      margin: 0;
      line-height: 1.5;
    }

    /* Newsletter */
    .newsletter {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.12));
      border: 1px solid rgba(99, 102, 241, 0.2);
      border-radius: 24px;
      padding: 50px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
    }
    .newsletter__title {
      color: #fff;
      font-size: 1.6rem;
      font-weight: 800;
      margin: 0 0 8px;
    }
    .newsletter__desc {
      color: rgba(255,255,255,0.5);
      margin: 0;
      font-size: 0.95rem;
    }
    .newsletter__form {
      display: flex;
      gap: 10px;
    }
    .newsletter__input {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      padding: 14px 20px;
      color: #fff;
      font-size: 0.95rem;
      width: 280px;
      outline: none;
    }
    .newsletter__input::placeholder { color: rgba(255,255,255,0.35); }
    .newsletter__input:focus { border-color: rgba(99, 102, 241, 0.5); }
    .newsletter__btn {
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 14px 28px;
      font-weight: 700;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s ease;
      box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
    }
    .newsletter__btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
    }

    @media (max-width: 1024px) {
      .products-grid, .features { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .hero__title { font-size: 2.2rem; }
      .hero__stats { gap: 20px; flex-wrap: wrap; }
      .categories { grid-template-columns: 1fr; }
      .products-grid, .features { grid-template-columns: 1fr; }
      .newsletter { flex-direction: column; text-align: center; }
      .newsletter__form { flex-direction: column; }
      .newsletter__input { width: 100%; }
    }
  `]
})
export class HomeComponent {
    productService = inject(ProductService);
}
