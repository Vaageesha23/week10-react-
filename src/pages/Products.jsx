import { Link } from "react-router-dom";
import { products } from "../data/products";

function Products(){

return(

<div className="products-page">

<h1>🔥 Trending Products</h1>

<div className="products-grid">

{products.map((p)=>(
<div className="product-card" key={p.id}>

<img src={p.image} alt={p.name} />

<h3>{p.name}</h3>

<p className="price">{p.price}</p>

<Link to={`/products/${p.id}`}>
<button className="btn">View Details</button>
</Link>

</div>
))}

</div>

</div>

);

}

export default Products;