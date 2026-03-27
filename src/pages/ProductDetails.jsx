import { useParams, Outlet, Link } from "react-router-dom";
import { products } from "../data/products";

function ProductDetails(){

const {id}=useParams();

const product=products.find(p=>p.id===parseInt(id));

return(

<div className="card">

<h2>{product.name}</h2>

<img src={product.image} className="detail-img"/>

<p className="price">{product.price}</p>

<Link to="reviews">
<button className="btn">See Reviews</button>
</Link>

<Outlet/>

</div>

);

}

export default ProductDetails;