import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false); // Toggle between login and signup

  useEffect(() => {
    setError(""); // Clear error when switching modes
  }, [isSignup]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (isSignup) {
      // 🔹 Signup
      const existingUser = storedUsers.find((u) => u.email === email);
      if (existingUser) {
        setError("User already exists. Please login.");
        return;
      }

      const newUser = { email, password, name: email.split("@")[0] };
      storedUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(storedUsers));

      login(newUser);
      navigate("/");
    } else {
      // 🔹 Login
      const existingUser = storedUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (existingUser) {
        login(existingUser);
        navigate("/");
      } else {
        setError("Invalid email or password");
      }
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>{isSignup ? "Sign Up" : "Login"}</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "inline-block",
          textAlign: "left",
          marginTop: "20px",
          minWidth: "300px",
        }}
      >
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: "block", width: "100%", padding: "10px", margin: "10px 0 20px 0" }}
        />

        <label>Password:</label>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ flex: 1, padding: "10px", margin: "10px 0 20px 0" }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              padding: "10px",
              cursor: "pointer",
              backgroundColor: "#ddd",
              border: "1px solid #ccc",
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#000",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            onClick={() => setIsSignup(!isSignup)}
            style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;