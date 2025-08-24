import Product from "./Product.jsx";

function ProductTab(){
    return (
        <div className="ProductTab">
            <Product title = "Book" price = {20}/>
            <Product title = "Pen" price = {1000}/>
            <Product title = "Laptop" price = {80000}/>
        </div>
    )
}

export default ProductTab ;