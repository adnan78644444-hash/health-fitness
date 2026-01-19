import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getDocs(collection(db, "users"))
      .then(res => setUsers(res.docs.map(d => d.data())));
  }, []);

  return (
    <div className="admin">
      <h1>Admin Dashboard</h1>
      <h3>Total Users: {users.length}</h3>

      {users.map((u, i) => (
        <p key={i}>{u.email} - {u.role}</p>
      ))}

      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}