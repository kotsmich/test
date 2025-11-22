export interface ProductItem {
    id: string;
    name: string;
    type: ProductType;
    price: number;
    initialPrice?:number;
    quantity: number;
    image?: string;
    discount?: number;
}

export enum ProductType {
    'food',
    'market-item',
    'subscription',
}