import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';

@Component({
    selector: 'shop-catalog',
    standalone: true,
    imports: [RouterLink, ProductCardComponent],
    template: `
    <div class="catalog">
      <div class="catalog__header">
        <div class="container">
          <h1 class="catalog__title">Каталог товарів</h1>
          <p class="catalog__subtitle">Знайдіть ідеальний товар серед {{ filteredProducts().length }} позицій</p>
        </div>
      </div>

      <div class="container">
        <div class="catalog__layout">
          <!-- Sidebar Filters -->
          <aside class="catalog__filters">
            <div class="filter-group">
              <h3 class="filter-group__title">Категорії</h3>
              @for (cat of productService.categories(); track cat.id) {
                <button class="filter-btn" [class.active]="selectedCategory() === cat.id"
                        (click)="selectCategory(cat.id)">
                  <span class="filter-btn__icon">{{ cat.icon }}</span>
                  <span class="filter-btn__name">{{ cat.name }}</span>
                  <span class="filter-btn__count">{{ cat.count }}</span>
                </button>
              }
            </div>

            <div class="filter-group">
              <h3 class="filter-group__title">Ціна</h3>
              <div class="price-range">
                <input type="number" [(value)]="minPrice" placeholder="Від" class="price-input"
                       (input)="onPriceChange($event, 'min')" />
                <span class="price-sep">—</span>
                <input type="number" [(value)]="maxPrice" placeholder="До" class="price-input"
                       (input)="onPriceChange($event, 'max')" />
              </div>
            </div>

            <div class="filter-group">
              <h3 class="filter-group__title">Сортування</h3>
              <select class="sort-select" (change)="onSortChange($event)">
                <option value="default">За замовчуванням</option>
                <option value="price-asc">Ціна: від дешевших</option>
                <option value="price-desc">Ціна: від дорожчих</option>
                <option value="rating">За рейтингом</option>
                <option value="name">За назвою</option>
              </select>
            </div>

            <div class="filter-group">
              <label class="checkbox-label">
                <input type="checkbox" [checked]="onlyInStock()" (change)="toggleInStock()" />
                <span class="checkbox-custom"></span>
                Тільки в наявності
              </label>
            </div>
          </aside>

          <!-- Products Grid -->
          <div class="catalog__main">
            <div class="catalog__toolbar">
              <span class="catalog__results">
                Знайдено: <strong>{{ filteredProducts().length }}</strong> товарів
              </span>
              <div class="catalog__search">
                <input type="text" placeholder="Пошук в каталозі..." class="catalog__search-input"
                       (input)="onSearch($event)" />
              </div>
              <div class="catalog__view-toggle">
                <button class="view-btn" [class.active]="viewMode() === 'grid'" (click)="viewMode.set('grid')">⊞</button>
                <button class="view-btn" [class.active]="viewMode() === 'list'" (click)="viewMode.set('list')">☰</button>
              </div>
            </div>

            <div class="products-grid" [class.list-view]="viewMode() === 'list'">
              @for (product of filteredProducts(); track product.id) {
                <shop-product-card [product]="product" />
              } @empty {
                <div class="catalog__empty">
                  <span class="catalog__empty-icon">😔</span>
                  <p>Товарів не знайдено</p>
                  <span>Спробуйте змінити фільтри</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .catalog { padding-top: 72px; }
    .catalog__header {
      padding: 50px 0 30px;
      text-align: center;
      background: linear-gradient(to bottom, rgba(99,102,241,0.08), transparent);
    }
    .container { max-width: 1400px; margin: 0 auto; padding: 0 24px; }
    .catalog__title {
      color: #fff;
      font-size: 2.2rem;
      font-weight: 800;
      margin: 0 0 8px;
    }
    .catalog__subtitle {
      color: rgba(255,255,255,0.45);
      margin: 0;
      font-size: 1rem;
    }
    .catalog__layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 32px;
      padding: 30px 0 60px;
    }
    .catalog__filters {
      position: sticky;
      top: 96px;
      align-self: start;
    }
    .filter-group {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .filter-group__title {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 700;
      margin: 0 0 14px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .filter-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      background: none;
      border: 1px solid transparent;
      border-radius: 10px;
      color: rgba(255,255,255,0.6);
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: left;
    }
    .filter-btn:hover {
      background: rgba(255,255,255,0.04);
      color: #fff;
    }
    .filter-btn.active {
      background: rgba(99, 102, 241, 0.12);
      border-color: rgba(99, 102, 241, 0.25);
      color: #a5b4fc;
    }
    .filter-btn__count {
      margin-left: auto;
      font-size: 0.8rem;
      opacity: 0.5;
    }
    .price-range {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .price-input {
      flex: 1;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px;
      padding: 10px 12px;
      color: #fff;
      font-size: 0.85rem;
      outline: none;
    }
    .price-input:focus { border-color: rgba(99,102,241,0.4); }
    .price-sep { color: rgba(255,255,255,0.3); }
    .sort-select {
      width: 100%;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px;
      padding: 10px 14px;
      color: #fff;
      font-size: 0.9rem;
      outline: none;
      cursor: pointer;
    }
    .sort-select option { background: #1a1a3e; }
    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 10px;
      color: rgba(255,255,255,0.7);
      font-size: 0.9rem;
      cursor: pointer;
    }
    .checkbox-label input { display: none; }
    .checkbox-custom {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255,255,255,0.2);
      border-radius: 6px;
      position: relative;
      transition: all 0.2s;
    }
    .checkbox-label input:checked + .checkbox-custom {
      background: linear-gradient(135deg, #6366f1, #a855f7);
      border-color: transparent;
    }
    .checkbox-label input:checked + .checkbox-custom::after {
      content: '✓';
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .catalog__toolbar {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }
    .catalog__results {
      color: rgba(255,255,255,0.5);
      font-size: 0.9rem;
    }
    .catalog__results strong { color: #fff; }
    .catalog__search {
      flex: 1;
    }
    .catalog__search-input {
      width: 100%;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 12px;
      padding: 10px 16px;
      color: #fff;
      font-size: 0.9rem;
      outline: none;
    }
    .catalog__search-input:focus { border-color: rgba(99,102,241,0.4); }
    .catalog__search-input::placeholder { color: rgba(255,255,255,0.3); }
    .catalog__view-toggle {
      display: flex;
      gap: 6px;
    }
    .view-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      color: rgba(255,255,255,0.5);
      font-size: 1.1rem;
      cursor: pointer;
      transition: all 0.2s;
    }
    .view-btn.active {
      background: rgba(99,102,241,0.15);
      border-color: rgba(99,102,241,0.3);
      color: #a5b4fc;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .products-grid.list-view {
      grid-template-columns: 1fr;
    }
    .catalog__empty {
      grid-column: 1 / -1;
      text-align: center;
      padding: 80px 20px;
    }
    .catalog__empty-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 12px;
    }
    .catalog__empty p {
      color: #fff;
      font-size: 1.1rem;
      font-weight: 600;
      margin: 0 0 6px;
    }
    .catalog__empty span {
      color: rgba(255,255,255,0.4);
      font-size: 0.9rem;
    }
    @media (max-width: 1024px) {
      .products-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .catalog__layout { grid-template-columns: 1fr; }
      .catalog__filters { position: static; }
      .products-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CatalogComponent implements OnInit {
    productService = inject(ProductService);
    private route = inject(ActivatedRoute);

    selectedCategory = signal('all');
    searchQuery = signal('');
    sortBy = signal('default');
    onlyInStock = signal(false);
    viewMode = signal<'grid' | 'list'>('grid');
    minPrice = 0;
    maxPrice = 99999;

    filteredProducts = computed(() => {
        let products = this.productService.getProductsByCategory(this.selectedCategory());

        if (this.searchQuery()) {
            const q = this.searchQuery().toLowerCase();
            products = products.filter(p =>
                p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
            );
        }

        if (this.onlyInStock()) {
            products = products.filter(p => p.inStock);
        }

        products = products.filter(p => p.price >= this.minPrice && p.price <= this.maxPrice);

        switch (this.sortBy()) {
            case 'price-asc':
                products = [...products].sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                products = [...products].sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                products = [...products].sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                products = [...products].sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        return products;
    });

    ngOnInit(): void {
        this.route.queryParams.subscribe(params => {
            if (params['category']) {
                this.selectedCategory.set(params['category']);
            }
        });
    }

    selectCategory(cat: string): void {
        this.selectedCategory.set(cat);
    }

    onSearch(e: Event): void {
        this.searchQuery.set((e.target as HTMLInputElement).value);
    }

    onSortChange(e: Event): void {
        this.sortBy.set((e.target as HTMLSelectElement).value);
    }

    onPriceChange(e: Event, type: 'min' | 'max'): void {
        const val = +(e.target as HTMLInputElement).value;
        if (type === 'min') this.minPrice = val;
        else this.maxPrice = val;
        this.searchQuery.update(v => v); // trigger recompute
    }

    toggleInStock(): void {
        this.onlyInStock.update(v => !v);
    }
}
