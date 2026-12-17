import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import API from '../api';
import { loginUser } from '../redux/slices/authSlice';

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/register', {
        name,
        email,
        password,
        role,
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Sign up" description="Create a free Skill Forge account and start your first module today." path="/signup" />
      <Header />
      <div className="min-h-screen bg-ink flex items-center justify-center px-4 py-16">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-panel border border-line rounded-2xl overflow-hidden">
          {/* Left panel */}
          <div className="hidden md:flex flex-col justify-center relative bg-gradient-to-br from-panel-raised to-ink p-10 overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-ember-core/25 blur-3xl rounded-full" />
            <h2 className="font-display text-3xl font-semibold text-spark relative z-10">
              Skill<span className="text-ember-hot">Forge</span>
            </h2>
            <p className="text-steel mt-4 relative z-10 max-w-xs">
              Structured modules, real labs, and graded quizzes — build your
              first project this week.
            </p>
          </div>

          {/* Form */}
          <div className="p-10 flex flex-col justify-center">
            <h2 className="font-display text-2xl font-semibold text-spark mb-6">Create your account</h2>

            <form onSubmit={handleSignup} className="space-y-5">
              <div>
                <label className="block text-sm text-steel mb-1.5">Full name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-ink border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-steel mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-ink border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-steel mb-1.5">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-ink border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-steel mb-1.5">I'm signing up as a...</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'student', label: 'Student', hint: 'Buy & take courses' },
                    { value: 'teacher', label: 'Teacher', hint: 'Create & sell courses' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setRole(option.value)}
                      className={`px-4 py-3 rounded-lg border text-left transition-colors ${
                        role === option.value
                          ? 'border-ember-core bg-ember-core/10 text-spark'
                          : 'border-line text-steel hover:border-steel-dim'
                      }`}
                    >
                      <span className="block font-medium">{option.label}</span>
                      <span className="block text-xs text-steel-dim">{option.hint}</span>
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-ember-hot text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 font-medium rounded-lg transition-colors ${
                  loading ? "bg-ember-core/50 cursor-not-allowed text-spark" : "bg-ember-core hover:bg-ember-core-dim text-spark"
                }`}
              >
                {loading ? "Creating account..." : "Sign up"}
              </button>
            </form>

            <p className="text-xs text-steel-dim mt-6 text-center">
              By signing up, you agree to our terms and privacy policy.
            </p>

            <p className="text-sm text-center text-steel mt-4">
              Already have an account?{' '}
              <Link to="/login" className="text-ember-hot hover:text-spark font-medium transition-colors">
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
