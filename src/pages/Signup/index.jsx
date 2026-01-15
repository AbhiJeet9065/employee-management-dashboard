import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupApi, checkUserApi } from "../../api/employeeApi";
import "../Login/styles.css";

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const existing = await checkUserApi(email);
      console.log("EXISTING:", existing.data);

      if (existing.data.length > 0) {
        setError("Email already registered");
        return;
      }

      const res = await signupApi({ name, email, password });
      console.log("SIGNUP RESPONSE:", res.data);

      navigate("/", { replace: true });
    } catch (err) {
      console.log("SIGNUP ERROR:", err);
      setError("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign Up</h2>

        <form onSubmit={handleSignup}>
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
