import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import API from '../api';
import { loginUser } from '../redux/slices/authSlice';

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await API.post('/auth/register', {
        name,
        email,
        password,
        role: 'student',
      });

      const { token, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('role', user.role);
      localStorage.setItem('userId', user._id);

      dispatch(loginUser(user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Try again.');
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

          {/* Signup Form */}
          <div className="p-10 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Create Your Account
            </h2>

            <form onSubmit={handleSignup} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="you@example.com"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
              >
                Sign Up
              </button>
            </form>

            {/* Other Signup Options */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm mb-3">Or sign up with</p>
              <div className="flex justify-center gap-4">
                {['google', 'facebook', 'apple'].map((provider) => (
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

            <p className="text-xs text-gray-500 mt-6 text-center">
              By signing up, you agree to our <Link className="text-blue-600 hover:underline">Terms of Use</Link> and <Link className="text-blue-600 hover:underline">Privacy Policy</Link>.
            </p>

            <p className="text-sm text-center text-gray-700 mt-4">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 font-medium hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Signup;
