import products from "../data";
import ProductCard from "../components/ProductCard";
import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useSelector } from "react-redux";

export default function Home() {
  const [search, setSearch] = useState("");
  const { user } = useContext(UserContext);
  const { items } = useSelector(state => state.cart);

  const total = items.reduce((a, b) => a + b.price * b.quantity, 0);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Welcome👋</h2>

      <input
        placeholder="Search products..."
        onChange={e => setSearch(e.target.value)}
      />

      <h3>🛒 Items: {items.length} | Total: ₹{total}</h3>

      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
