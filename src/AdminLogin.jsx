import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Lock, User } from "lucide-react";
import "./assets/styles.css";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:9090/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (data.role === "CUSTOMER") {
          navigate("/customerhome");
        } else if (data.role === "ADMIN") {
          navigate("/admindashboard");
        } else {
          navigate("/admin"); // Redirect to a default page if role is unknown
        }
      } else {
        const errorMessage =
          data.error || "Something went wrong. Please try again.";
        throw new Error(errorMessage);
      }
    } catch (err) {
      setError(err.message || "Unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-layout">
      <div className="page-container1">
        <div className="form-container">
          <div style={{ marginBottom: "8px" }}>
            <Shield size={48} style={{ color: "#00ABE4", marginBottom: "16px" }} />
          </div>
          <h1 className="form-title">Admin Portal</h1>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "8px" }}>
            Secure access for administrators
          </p>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={handleSignIn} className="form-content">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                <User size={16} />
                Admin Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="form-input"
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <Lock size={16} />
                Admin Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
                disabled={isLoading}
              />
            </div>
            <button type="submit" className="form-button" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Enter As Admin"}
            </button>
          </form>
          <div className="form-footer">
            <p style={{ margin: 0 }}>
              Not an admin?{" "}
              <Link to="/" className="form-link">
                Login as User
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
