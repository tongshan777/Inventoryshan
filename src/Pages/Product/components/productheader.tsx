export default function ProductHeader({
    query, // the text inside the search box
    onQueryChange, // callback function when the text inside the search box changes
    onAddNew, // callback function when the button is clicked
}: {
    query: string;
    onQueryChange: (v: string) => void; // a function that takes the new query string as a parameter and returns nothing(void)
    onAddNew: () => void; // a function that takes no parameters and returns nothing(void)
}) {
    return (
        // outer container that wraps the whole headerlayout
        <div className="productHeader">
            <h1 className="productTitle">Products</h1>
            <div className="productHeaderSpacer" /> 
            <input
                value={query} //this value is controlled by the parent state
                onChange={(e) => onQueryChange(e.target.value)} // when user types, send the new text back to the parent component through the onQueryChange callback
                placeholder="Search here"
                className="productSearch" // CSS class for styling the search box
            />
            <button onClick={onAddNew} className="productAddBtn">
                + Add New Product
            </button>
        </div>
    );
}