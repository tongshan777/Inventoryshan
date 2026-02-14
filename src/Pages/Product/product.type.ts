// Define TypeScript types for Product related data structures
export type ProductStatus = {
    id?: number;
    name?: string;
    description?: string | null;
};

// Represents the relationship between Product and ProductCategory
export type ProductToProductCategories = {
    id?: number;
    productId?: number;
    productCategoryId?: number;
    name?: string;
};

// The main Product type, with optional properties to support both camelCase and PascalCase naming conventions
export type Product = {
    Id?: number;
    SKU?: string;
    Name?: string;
    Description?: string | null;
    Cost?: number;
    RetailPrice?: number;
    OnHand?: number;
    OnOrder?: number;
    ReorderPoint?: number;
    ReorderQuantity?: number;
    ProductStatusId?: number | null;
    ProductStatus?: ProductStatus;
    ProductCategoriesForProduct?: ProductToProductCategories[];

    id?: number;
    sku?: string;
    name?: string;
    description?: string | null;
    cost?: number;
    retailPrice?: number;
    onHand?: number;
    onOrder?: number;
    reorderPoint?: number;
    reorderQuantity?: number;
    productStatusId?: number | null;
    productStatus?: ProductStatus;
    productCategoriesForProduct?: ProductToProductCategories[];
};