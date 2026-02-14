import type { Product } from "../product.type";

function getId(p: Product) {
    return p.id ?? p.Id ?? -1;
}

function getSku(p: Product) {
    return p.sku ?? p.SKU ?? "";
}

function getName(p: Product) {
    return p.name ?? p.Name ?? "";
}

function getDescription(p: Product) {
    return p.description ?? p.Description ?? "";
}

function getCost(p: Product) {
    return p.cost ?? p.Cost ?? 0;
}

function getRetailPrice(p: Product) {
    return p.retailPrice ?? p.RetailPrice ?? 0;
}

function getOnHand(p: Product) {
    return p.onHand ?? p.OnHand ?? 0;
}

function getOnOrder(p: Product) {
    return p.onOrder ?? p.OnOrder ?? 0;
}

function getReorderPoint(p: Product) {
    return p.reorderPoint ?? p.ReorderPoint ?? 0;
}

function getReorderQuantity(p: Product) {
    return p.reorderQuantity ?? p.ReorderQuantity ?? 0;
}

function getProductStatusId(p: Product) {
    return p.productStatusId ?? p.ProductStatusId ?? null;
}

function isActive(p: Product) {
    return getProductStatusId(p) === 1;
}

// covert a product's category list into display text
function getCategoriesText(p: Product) {
    // get the category list from the product
    const list =
        p.productCategoriesForProduct ??
        p.ProductCategoriesForProduct ??
        [];
    // covert category object list to category name list
    return list
        .map((x) => x.name ?? "") // get the name of each category, if name is undefined, use empty string
        .filter(Boolean) // filter out empty names
        .join(", "); // join the names with comma
}

// a helper function to clamp a number between a minimum and maximum value
function clamp(n: number, min: number, max: number) {
    return Math.max(min, Math.min(max, n));
}

export default function ProductTable({ products }: { products: Product[] }) {
    return (
        <div className="tableCard">
            <table className="productTable">
                <thead>
                    <tr>
                        <th className="colCheck">
                            <input type="checkbox" aria-label="select all" />
                        </th>
                        <th>ID</th>
                        <th>SKU</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th className="colRight">Cost</th>
                        <th className="colRight">Retail Price</th>
                        <th>On Hand</th>
                        <th>On Order</th>
                        <th>Reorder Point</th>
                        <th>Reorder Quantity</th>
                        <th>Status</th>
                        <th>Categories </th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((p) => {
                        const id = getId(p);
                        const sku = getSku(p);
                        const name = getName(p);
                        const description = getDescription(p);
                        const cost = getCost(p);
                        const retailPrice = getRetailPrice(p);
                        const onHand = getOnHand(p);
                        const onOrder = getOnOrder(p);
                        const reorderPoint = getReorderPoint(p);
                        const reorderQuantity = getReorderQuantity(p);
                        const active = isActive(p);
                        const categoriesText = getCategoriesText(p);

                        // calculate the percentage of onHand stock compared to total stock (onHand + onOrder), and clamp it between 0 and 100
                        const totalStock = Math.max(1, onHand + onOrder);
                        const pct = clamp(Math.round((onHand / totalStock) * 100), 0, 100);

                        return (
                            <tr key={id}>
                                <td className="colCheck">
                                    <input type="checkbox" aria-label={`select ${name}`} />
                                </td>

                                <td className="mono">{id}</td>
                                <td className="mono">{sku}</td>
                                <td>{name || "-"}</td>
                                <td>{description || "-"}</td>

                                <td className="colRight">${cost.toFixed(2)}</td>
                                <td className="colRight">${retailPrice.toFixed(2)}</td>

                                <td>
                                    <div className="stockCell">
                                        <div className="barTrack">
                                            <div className="barFill" style={{ width: `${pct}%` }} />
                                        </div>
                                        <div className="stockText">
                                            {onHand}/{totalStock}
                                        </div>
                                    </div>
                                </td>

                                <td>{onOrder}</td>
                                <td>{reorderPoint}</td>
                                <td>{reorderQuantity}</td>

                                <td>
                                    <label className="switch">
                                        <input type="checkbox" checked={active} readOnly />
                                        <span className="slider" />
                                    </label>
                                </td>
                                <td>{categoriesText}</td>

                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {products.length === 0 && (
                <div style={{ padding: 14, color: "#666" }}>No products found.</div>
            )}
        </div>
    );
}