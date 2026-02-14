import { useEffect, useMemo, useState } from "react";
import type { Product } from "./product.type";
import { mockProducts } from "./product.mock";
import { ProductHeader, ProductFilters, ProductTable } from ".";
import "./Productpage.css";

export default function Productpage() {
  // fixed mock data for UI now  
  const products: Product[] = mockProducts;
  // the text inside the search box
  const [query, setQuery] = useState("");
  // the category filter, default to ALL
  const [category, setCategory] = useState("ALL");

  // filter the products based on the search query and category filter
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return products.filter((p) => {
      // read the SKU and Name from the product, support both camelCase and PascalCase and convert to lower case
      const sku = (p.sku ?? p.SKU ?? "").toLowerCase();
      const name = (p.name ?? p.Name ?? "").toLowerCase();

      // check if the SKU or Name includes the search query
      const passSearch = !q || sku.includes(q) || name.includes(q);

      // get the category list from the product, support both camelCase and PascalCase
      const list = p.productCategoriesForProduct ?? p.ProductCategoriesForProduct ?? [];
      // get category names from the category list
      const categoryNames = list.map((x) => x.name);
      // check if the category filter is ALL or the category list includes the category filter
      const passCategory = category === "ALL" || categoryNames.includes(category);
      // only return the product that pass both search and category filter
      return passSearch && passCategory;
    });
  }, [products, query, category]); // recalculate the filtered products when products, query or category changes

  return (
    <div className="productPage">
      <ProductHeader
        query={query}
        onQueryChange={setQuery}
        onAddNew={() => alert("Add New Product for UI only now")}
      />
      <ProductFilters category={category} onCategoryChange={setCategory} />
      <ProductTable products={filtered} />
    </div>
  );
}