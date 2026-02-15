export interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    description: string;
    image: string;
    category: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    badge?: string;
    colors?: string[];
    sizes?: string[];
}

export interface CartItem {
    product: Product;
    quantity: number;
    selectedColor?: string;
    selectedSize?: string;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    count: number;
}
