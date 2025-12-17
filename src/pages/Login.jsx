import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { loginUser } from "../redux/slices/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const resultAction = await dispatch(loginUser({ email, password })).unwrap();
      const user = resultAction.user;

      localStorage.setItem("token", resultAction.token);
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("userId", user._id);

      if (user.role === "admin") navigate("/admin");
      else navigate("/");
    } catch (err) {
      setError(err || "Login failed");
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white shadow-xl rounded-xl overflow-hidden">
          
          {/* Left Image */}
          <div className="hidden md:block">
            <img
              src="/new-img/logsign.webp"
              alt="SkillForge Learning"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Form */}
          <div className="p-10 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Log in to SkillForge
            </h2>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border bg-white border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border bg-white border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  required
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
              >
                Sign In
              </button>
            </form>

            {/* Other Login Options */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm mb-3">Or log in with</p>
              <div className="flex justify-center gap-4">
                {["google", "facebook", "apple"].map((provider) => (
                  <div
                    key={provider}
                    className="p-3 border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer"
                  >
                    <img
                      src={`/new-img/${provider}.svg`}
                      alt={provider}
                      className="w-6 h-6"
                    />
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-600 mt-6 text-center">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>

            {/* Demo Credentials */}
            <div className="mt-6 text-xs text-gray-500 border-t border-gray-200 pt-4">
              <p><strong>Admin:</strong> admin@cryptoplatform.com / Admin@123</p>
              <p>
                <strong>Student:</strong> john@example.com / 123456 <br />
                alice@example.com / password123
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
