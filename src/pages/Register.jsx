import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      setSuccessMessage(
        "Account created! Check your email to confirm, then log in."
      );
      setTimeout(() => navigate("/login"), 2500);
    } catch (err) {
      setErrors({ form: err.message || "Registration failed. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-charcoal-950 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Create your account
          </h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Join CodeForge and start building your skills
          </p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl shadow-premium p-8">
          {successMessage ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-lg px-4 py-3 text-center">
              {successMessage}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {errors.form && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-3 py-2">
                  {errors.form}
                </div>
              )}

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className={`w-full rounded-lg bg-charcoal-800 border px-3 py-2.5 text-zinc-50 placeholder-zinc-500 outline-none transition focus:ring-2 focus:ring-gold-100/40 ${
                    errors.name
                      ? "border-red-500"
                      : "border-charcoal-600 focus:border-gold-100"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full rounded-lg bg-charcoal-800 border px-3 py-2.5 text-zinc-50 placeholder-zinc-500 outline-none transition focus:ring-2 focus:ring-gold-100/40 ${
                    errors.email
                      ? "border-red-500"
                      : "border-charcoal-600 focus:border-gold-100"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full rounded-lg bg-charcoal-800 border px-3 py-2.5 text-zinc-50 placeholder-zinc-500 outline-none transition focus:ring-2 focus:ring-gold-100/40 ${
                    errors.password
                      ? "border-red-500"
                      : "border-charcoal-600 focus:border-gold-100"
                  }`}
                />
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1.5">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-zinc-300 mb-1.5"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full rounded-lg bg-charcoal-800 border px-3 py-2.5 text-zinc-50 placeholder-zinc-500 outline-none transition focus:ring-2 focus:ring-gold-100/40 ${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-charcoal-600 focus:border-gold-100"
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1.5">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold-100 hover:bg-gold-50 disabled:bg-gold-100/50 disabled:cursor-not-allowed text-charcoal-950 font-semibold rounded-lg py-2.5 transition"
              >
                {isSubmitting ? "Creating account..." : "Create Account"}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-zinc-400 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-gold-100 hover:text-gold-50 font-medium transition"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}