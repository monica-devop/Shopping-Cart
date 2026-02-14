import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  dispatch(clearCart());

  return (
    <div className="container">
      <h2>🎉 Order Placed Successfully!</h2>

      <button onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
}
