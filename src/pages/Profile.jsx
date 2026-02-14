import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div className="container">
      <h2>Profile</h2>

      <input
        value={user.name}
        onChange={e => setUser({ ...user, name: e.target.value })}
      />

      <input
        value={user.email}
        onChange={e => setUser({ ...user, email: e.target.value })}
      />

      <input
        value={user.address}
        onChange={e => setUser({ ...user, address: e.target.value })}
      />
    </div>
  );
}
