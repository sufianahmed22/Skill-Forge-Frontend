import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import { loginUser } from "../redux/slices/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // "Try a demo account" cards — fills the form and submits, same as a
  // real login (not a silent auto-login), so the usual redirect-by-role
  // logic below still runs. Matches the 7 accounts seeded by
  // Backend/data/usersData.js / seed.js.
  const DEMO_ACCOUNTS = [
    { label: "Student — John Doe", email: "student1@skillforge.com" },
    { label: "Student — Alice Smith", email: "student2@skillforge.com" },
    { label: "Student — Mohammed Khan", email: "student3@skillforge.com" },
    { label: "Teacher — Sofia Ali", email: "teacher1@skillforge.com" },
    { label: "Teacher — Liam Zhang", email: "teacher2@skillforge.com" },
    { label: "Teacher — Priya Nair", email: "teacher3@skillforge.com" },
    { label: "Superadmin", email: "superadmin@skillforge.com" },
  ];
  const DEMO_PASSWORD = "Demo@123";

  const handleDemoLogin = (demoEmail) => {
    setEmail(demoEmail);
    setPassword(DEMO_PASSWORD);
    // Submit on the next tick so the state updates above are applied first.
    setTimeout(() => {
      document.getElementById("login-form")?.requestSubmit();
    }, 0);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const resultAction = await dispatch(loginUser({ email, password })).unwrap();
      const user = resultAction.user;

      localStorage.setItem("token", resultAction.token);
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user._id);

      if (user.role === "superadmin") navigate("/admin");
      else if (user.role === "teacher") navigate("/teacher");
      else if (user.role === "student") navigate("/student");
      else navigate("/");
    } catch (err) {
      setError(err || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Log in" description="Log in to your Skill Forge account to continue your courses." path="/login" />
      <Header />
      <div className="min-h-screen bg-ink flex items-center justify-center px-4 py-16">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-panel border border-line rounded-2xl overflow-hidden">
          {/* Left panel */}
          <div className="hidden md:flex flex-col justify-center relative bg-gradient-to-br from-panel-raised to-ink p-10 overflow-hidden">
            <div className="absolute -top-10 -left-10 w-56 h-56 bg-ember-core/25 blur-3xl rounded-full" />
            <h2 className="font-display text-3xl font-semibold text-spark relative z-10">
              Skill<span className="text-ember-hot">Forge</span>
            </h2>
            <p className="text-steel mt-4 relative z-10 max-w-xs">
              Pick up right where you left off — your modules, labs, and quiz
              scores are all here.
            </p>
          </div>

          {/* Form */}
          <div className="p-10 flex flex-col justify-center">
            <h2 className="font-display text-2xl font-semibold text-spark mb-6">Log in</h2>

            <form id="login-form" onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm text-steel mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-ink border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-steel mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-ink border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
                  required
                />
              </div>

              {error && <p className="text-ember-hot text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 font-medium rounded-lg transition-colors ${
                  loading ? "bg-ember-core/50 cursor-not-allowed text-spark" : "bg-ember-core hover:bg-ember-core-dim text-spark"
                }`}
              >
                {loading ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="text-sm text-steel mt-6 text-center">
              Don't have an account?{" "}
              <Link to="/signup" className="text-ember-hot hover:text-spark font-medium transition-colors">
                Sign up
              </Link>
            </p>

            <div className="mt-8 pt-6 border-t border-line">
              <p className="text-xs text-steel-dim mb-3 text-center">Try a demo account</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((acct) => (
                  <button
                    key={acct.email}
                    type="button"
                    onClick={() => handleDemoLogin(acct.email)}
                    disabled={loading}
                    className="px-3 py-2 text-xs rounded-lg border border-line text-steel hover:text-spark hover:border-ember-core/40 transition-colors text-left"
                  >
                    {acct.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
