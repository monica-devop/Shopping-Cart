import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);

  const inCart = items.find(i => i.id === product.id);

  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card-link">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>

      <p className="price">₹{product.price}</p>

      {inCart ? (
        <button
          className="remove-btn"
          onClick={() => dispatch(removeFromCart(product.id))}
        >
          Remove
        </button>
      ) : (
        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
      )}
    </div>
  );
}
