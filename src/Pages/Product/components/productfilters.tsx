export default function ProductFilters({
  category, // the category filter, default to ALL
  onCategoryChange, // callback function when the category filter changes
}: {
  category: string;
  onCategoryChange: (v: string) => void;
}) {
  return (
    <div className="productFilters">
      
      <div className="filterBox"> 
        <span className="filterLabel">Show :</span>
        <select
          className="filterSelect"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)} // call the onCategoryChange callback function with the new category when the select value changes
        >
          <option value="ALL">All Products</option>
          <option value="Clothes">Clothes</option>
          <option value="Accessories">Accessories</option>
          <option value="Shoes">Shoes</option>
        </select>
      </div>

      <div className="filterBox">
        <span className="filterLabel">Show Price :</span>
        <select className="filterSelect">
          <option>All</option>
          <option>$0 - $50</option>
          <option>$50 - $100</option>
          <option>$100 - $120</option>
          <option>$120+</option>
        </select>
      </div>

      <div className="filterBox">
        <span className="filterLabel">Show :</span>
        <select className="filterSelect">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
  );
}