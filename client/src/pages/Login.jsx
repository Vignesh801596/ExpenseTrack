import { useState } from "react";
import { ArrowRight, Eye, EyeOff, WalletCards } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    const normalizedEmail = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await login(normalizedEmail, password, rememberMe);
      navigate(location.state?.from || "/", { replace: true });
    } catch (error) {
      setErrors({ form: getErrorMessage(error) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-intro" aria-label="ExpenseTrack">
        <div className="auth-brand">
          <span className="auth-brand-icon"><WalletCards size={23} /></span>
          <span>ExpenseTrack</span>
        </div>
        <div className="auth-intro-copy">
          <p className="auth-eyebrow">YOUR FINANCES, IN FOCUS</p>
          <h1>Make every rupee count.</h1>
          <p>Sign in to see your spending clearly and keep your financial goals moving forward.</p>
        </div>
        <p className="auth-footer-note">A clearer view of your money starts here.</p>
      </section>

      <section className="auth-form-area">
        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="auth-eyebrow">WELCOME BACK</p>
            <h2>Sign in to your account</h2>
            <p className="muted">Enter your details to continue to ExpenseTrack.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {errors.form && <p className="form-error" role="alert">{errors.form}</p>}

            <label htmlFor="login-email">
              Email address
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                placeholder="you@example.com"
                required
              />
              {errors.email && <span className="field-error" id="login-email-error">{errors.email}</span>}
            </label>

            <label htmlFor="login-password">
              Password
              <span className="auth-password-field">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  placeholder="Enter your password"
                  required
                />
                <button
                  className="auth-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
              {errors.password && <span className="field-error" id="login-password-error">{errors.password}</span>}
            </label>

            <div className="auth-form-options">
              <label className="auth-checkbox">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Remember me</span>
              </label>
            </div>

            <button className="btn auth-submit" type="submit" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="auth-switch">
            Don&apos;t have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
