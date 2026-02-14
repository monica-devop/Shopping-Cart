import { useParams, useNavigate } from "react-router-dom";
import products from "../data";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = products.find(p => p.id === +id);
  const { items } = useSelector(state => state.cart);

  const inCart = items.find(i => i.id === product.id);

  return (
    <div className="container">
      <img src={product.image} width="300" />
      <h2>{product.name}</h2>
      <h3>₹{product.price}</h3>

      {inCart ? (
        <button onClick={() => dispatch(removeFromCart(product.id))}>
          Remove from Cart
        </button>
      ) : (
        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
      )}

      <br /><br />
      <button onClick={() => navigate(-1)}>⬅ Go Back</button>
    </div>
  );
}
