import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    login(`demo-token:${email}`);
    navigate("/trade");
  };

  return (
    <form onSubmit={submit} style={{ padding: 48, display: "grid", gap: 12, maxWidth: 360 }}>
      <h2>Register</h2>
      <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" required placeholder="Password" />
      <button type="submit">Create Account</button>
    </form>
  );
}
