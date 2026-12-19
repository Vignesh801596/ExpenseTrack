import { useState } from "react";
import { ArrowRight, Eye, EyeOff, WalletCards } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../services/api.js";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (confirmPassword !== password) nextErrors.confirmPassword = "Passwords do not match.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await register(normalizedEmail, password);
      navigate("/", { replace: true });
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
          <p className="auth-eyebrow">A FRESH START</p>
          <h1>Build better money habits.</h1>
          <p>Create your account to organize spending, set budgets, and track your savings goals.</p>
        </div>
        <p className="auth-footer-note">Your financial picture, all in one place.</p>
      </section>

      <section className="auth-form-area">
        <div className="auth-card">
          <div className="auth-card-heading">
            <p className="auth-eyebrow">GET STARTED</p>
            <h2>Create your account</h2>
            <p className="muted">Your account keeps your financial data private.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {errors.form && <p className="form-error" role="alert">{errors.form}</p>}

            <label htmlFor="register-email">
              Email address
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "register-email-error" : undefined}
                placeholder="you@example.com"
                required
              />
              {errors.email && <span className="field-error" id="register-email-error">{errors.email}</span>}
            </label>

            <label htmlFor="register-password">
              Password
              <span className="auth-password-field">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "register-password-error" : undefined}
                  placeholder="At least 8 characters"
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
              {errors.password && <span className="field-error" id="register-password-error">{errors.password}</span>}
            </label>

            <label htmlFor="register-confirm-password">
              Confirm password
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? "register-confirm-password-error" : undefined}
                placeholder="Enter your password again"
                required
              />
              {errors.confirmPassword && (
                <span className="field-error" id="register-confirm-password-error">{errors.confirmPassword}</span>
              )}
            </label>

            <button className="btn auth-submit" type="submit" disabled={submitting}>
              {submitting ? "Creating account..." : "Create account"}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
