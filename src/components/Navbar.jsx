import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const { items } = useSelector(state => state.cart);

  return (
    <div className="navbar">
      <h2 className="logo">SmartCart 🛒</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({items.length})</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}
