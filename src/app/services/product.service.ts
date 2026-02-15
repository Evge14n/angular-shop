import { Injectable, signal, computed } from '@angular/core';
import { Product, Category } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private readonly _products = signal<Product[]>([
        {
            id: 1,
            name: 'Преміум бездротові навушники',
            price: 2499,
            oldPrice: 3299,
            description: 'Навушники з активним шумоподавленням, 40 годин автономної роботи та преміальним звуком Hi-Res Audio.',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.8,
            reviews: 342,
            inStock: true,
            badge: 'Бестселер',
            colors: ['#1a1a2e', '#e94560', '#f5f5f5']
        },
        {
            id: 2,
            name: 'Смарт-годинник Ultra Pro',
            price: 8999,
            oldPrice: 11999,
            description: 'Флагманський смарт-годинник з AMOLED дисплеєм, GPS, SpO2 моніторингом та до 14 днів автономної роботи.',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.9,
            reviews: 891,
            inStock: true,
            badge: 'Новинка',
            colors: ['#0f3460', '#16213e', '#e94560']
        },
        {
            id: 3,
            name: 'Мінімалістичний рюкзак',
            price: 1899,
            description: 'Стильний міський рюкзак з водовідштовхувальної тканини, відділенням для ноутбука до 16" та USB-портом.',
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
            category: 'accessories',
            rating: 4.6,
            reviews: 156,
            inStock: true,
            colors: ['#1a1a2e', '#533483', '#0f3460']
        },
        {
            id: 4,
            name: 'Механічна клавіатура RGB',
            price: 3499,
            oldPrice: 4299,
            description: 'Геймерська механічна клавіатура з Hot-Swap перемикачами, PBT кейкапами та підсвіткою RGB.',
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.7,
            reviews: 234,
            inStock: true,
            badge: '-25%',
            colors: ['#1a1a2e', '#f5f5f5']
        },
        {
            id: 5,
            name: 'Кросівки Urban Flow',
            price: 4299,
            description: 'Легкі кросівки з дихаючим меш-верхом, амортизуючою підошвою та сучасним дизайном.',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
            category: 'fashion',
            rating: 4.5,
            reviews: 412,
            inStock: true,
            sizes: ['39', '40', '41', '42', '43', '44'],
            colors: ['#e94560', '#0f3460', '#1a1a2e']
        },
        {
            id: 6,
            name: 'Портативна Bluetooth колонка',
            price: 1599,
            oldPrice: 2199,
            description: 'Водонепроникна колонка IP67 з потужним 360° звуком та 20 годинами автономної роботи.',
            image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.4,
            reviews: 178,
            inStock: true,
            badge: 'Хіт',
            colors: ['#0f3460', '#e94560', '#16213e']
        },
        {
            id: 7,
            name: 'Шкіряний гаманець Classic',
            price: 1299,
            description: 'Елегантний гаманець з натуральної шкіри з RFID-захистом, відділеннями для карток та купюр.',
            image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
            category: 'accessories',
            rating: 4.3,
            reviews: 89,
            inStock: true,
            colors: ['#1a1a2e', '#533483']
        },
        {
            id: 8,
            name: 'Сонцезахисні окуляри Aviator',
            price: 2199,
            oldPrice: 2799,
            description: 'Класичні окуляри-авіатори з поляризованими лінзами та титановою оправою.',
            image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
            category: 'accessories',
            rating: 4.6,
            reviews: 267,
            inStock: true,
            colors: ['#FFD700', '#C0C0C0']
        },
        {
            id: 9,
            name: 'Бігова куртка WindShield',
            price: 3799,
            description: 'Вітрозахисна куртка для бігу з мембранною тканиною, вентиляцією та світловідбивачами.',
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
            category: 'fashion',
            rating: 4.7,
            reviews: 145,
            inStock: true,
            badge: 'Новинка',
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['#0f3460', '#1a1a2e']
        },
        {
            id: 10,
            name: 'Ігрова миша Phantom X',
            price: 1999,
            oldPrice: 2599,
            description: 'Геймерська миша з сенсором 25000 DPI, 11 програмованими кнопками та вагою лише 60г.',
            image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.8,
            reviews: 523,
            inStock: true,
            badge: 'Хіт',
            colors: ['#1a1a2e', '#e94560']
        },
        {
            id: 11,
            name: 'Фітнес-браслет Active Band',
            price: 1499,
            description: 'Тонкий фітнес-браслет з кольоровим AMOLED екраном, моніторингом сну та водозахистом 5ATM.',
            image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
            category: 'electronics',
            rating: 4.2,
            reviews: 310,
            inStock: false,
        },
        {
            id: 12,
            name: 'Стильна сумка через плече',
            price: 899,
            description: 'Компактна сумка з еко-шкіри, ідеальна для повсякденного використання з регульованим ремінцем.',
            image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
            category: 'accessories',
            rating: 4.4,
            reviews: 78,
            inStock: true,
            colors: ['#1a1a2e', '#533483', '#e94560']
        }
    ]);

    readonly products = this._products.asReadonly();

    readonly categories = signal<Category[]>([
        { id: 'all', name: 'Усі товари', icon: '🏪', count: 12 },
        { id: 'electronics', name: 'Електроніка', icon: '⚡', count: 6 },
        { id: 'fashion', name: 'Одяг та взуття', icon: '👟', count: 2 },
        { id: 'accessories', name: 'Аксесуари', icon: '🎒', count: 4 }
    ]);

    readonly featuredProducts = computed(() =>
        this._products().filter(p => p.badge).slice(0, 4)
    );

    getProductById(id: number): Product | undefined {
        return this._products().find(p => p.id === id);
    }

    getProductsByCategory(category: string): Product[] {
        if (category === 'all') return this._products();
        return this._products().filter(p => p.category === category);
    }

    searchProducts(query: string): Product[] {
        const q = query.toLowerCase();
        return this._products().filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }
}
