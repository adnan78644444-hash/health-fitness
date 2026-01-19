import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import Auth from "./Auth";
import Dashboard from "./Dashboard";
import Admin from "./Admin";

export default function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("");

  useEffect(() => {
    onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const snap = await getDoc(doc(db, "users", u.uid));
        setRole(snap.data()?.role);
      }
    });
  }, []);

  if (!user) return <Auth />;
  if (role === "admin") return <Admin />;
  return <Dashboard />;
}
