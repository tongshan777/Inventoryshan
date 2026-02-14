import type { Product } from "./product.type";

export const mockProducts: Product[] = [
    {
        Id: 1,
        SKU: "GD3457",
        Name: "Winter Hoodie",
        Description: "Hoodie",
        Cost: 70,
        RetailPrice: 120.5,
        OnHand: 50,
        OnOrder: 50,
        ReorderPoint: 20,
        ReorderQuantity: 40,
        ProductStatusId: 1,
        ProductStatus: { id: 1, name: "Active" },
        ProductCategoriesForProduct: [
        { id: 1, productId: 1, productCategoryId: 10, name: "Clothes" },
        ],
    },
    {
        Id: 2,
        SKU: "GD3458",
        Name: "Casual Hoodie",
        Description: "Hoodie",
        Cost: 55,
        RetailPrice: 99.0,
        OnHand: 20,
        OnOrder: 80,
        ReorderPoint: 30,
        ReorderQuantity: 50,
        ProductStatusId: 2,
        ProductStatus: { id: 2, name: "Inactive" },
        ProductCategoriesForProduct: [
            { id: 2, productId: 2, productCategoryId: 10, name: "Clothes" },
        ],
    },
];