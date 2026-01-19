import { auth } from "./firebase";
import { signOut } from "firebase/auth";

export default function Dashboard() {
  return (
    <div className="dash">
      <h1>User Dashboard</h1>
      <p>BMI, Calories, Water Tracker</p>
      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}
