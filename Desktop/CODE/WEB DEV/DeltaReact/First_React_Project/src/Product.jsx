import "./Product.css";
function Product({title,price}) {
  return (
    <div className="Product">
      <h1>{title}</h1>
      <h3>Price: {price *0.8}</h3>
    </div>
  )
}

export default Product;