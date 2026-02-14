import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { items } = useSelector(state => state.cart);

  // Calculate total price
  const total = items.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  // Empty Cart Message (Conditional Rendering ✅)
  if (items.length === 0) {
    return (
      <div className="container">
        <h2>🛒 Your Cart is Empty</h2>
        <Link to="/">
          <button>Go Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Your Cart 🛒</h2>

      {/* Cart Items List */}
      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}

      {/* Total Section */}
      <div className="total">
        <h2>Total Items: {items.length}</h2>
        <h2>Total Price: ₹{total}</h2>
      </div>

      {/* Checkout Button (Conditional Rendering ✅) */}
      {items.length > 0 && (
        <Link to="/checkout">
          <button>Proceed to Checkout</button>
        </Link>
      )}
    </div>
  );
}
