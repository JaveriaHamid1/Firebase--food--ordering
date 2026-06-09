// Login.jsx
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const Login = () => {
  const { login, signup, loginWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message.replace("Firebase: ", "").replace(/\(auth.*\)\.?/, ""));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err) {
      setError(err.message.replace("Firebase: ", "").replace(/\(auth.*\)\.?/, ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      {/* LEFT PANEL */}
      <div className="login-visual">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&auto=format&fit=crop&q=90"
          alt="Restaurant ambiance"
        />
        <div className="login-visual-overlay">
          <div className="login-brand">
            <div className="login-brand-icon">🍕</div>
            <span>Food Express</span>
          </div>
          <div className="login-visual-content">
            <div className="login-badge">
              <span className="badge-dot" />
              Open Now · Delivering in 25 min
            </div>
            <h2 className="login-tagline">
              Crafted with<br />
              <em>passion,</em><br />
              delivered with care.
            </h2>
            <p className="login-sub">
              Premium restaurant-quality meals at your doorstep. 
              Fresh ingredients, bold flavors, zero compromise.
            </p>
            <div className="login-stats">
              <div className="ls-item">
                <span className="ls-num">4.9★</span>
                <span className="ls-label">Rating</span>
              </div>
              <div className="ls-div" />
              <div className="ls-item">
                <span className="ls-num">25min</span>
                <span className="ls-label">Delivery</span>
              </div>
              <div className="ls-div" />
              <div className="ls-item">
                <span className="ls-num">50+</span>
                <span className="ls-label">Dishes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-panel">
        <div className="login-panel-inner">
          {/* Top logo for mobile */}
          <div className="login-panel-logo">🍕 Food Express</div>

          <div className="login-form-header">
            <h1>{mode === "login" ? "Welcome back" : "Join us today"}</h1>
            <p>{mode === "login" ? "Sign in to your account to continue ordering." : "Create your account and start ordering."}</p>
          </div>

          {error && <div className="login-error">⚠ {error}</div>}

          {/* Google Button */}
          <button className="google-btn" onClick={handleGoogle} disabled={loading}>
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Continue with Google
          </button>

          <div className="login-divider">
            <span>or continue with email</span>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="form-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Ali Hassan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign In →"
                : "Create Account →"}
            </button>
          </form>

          <p className="login-switch">
            {mode === "login" ? (
              <>
                New here?{" "}
                <button className="link-btn" onClick={() => { setMode("signup"); setError(""); }}>
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button className="link-btn" onClick={() => { setMode("login"); setError(""); }}>
                  Sign in
                </button>
              </>
            )}
          </p>

          <p className="login-note">
            By continuing, you agree to our Terms of Service & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;