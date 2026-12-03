import { useState } from 'react';
import axios from 'axios';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? form : { email: form.email, password: form.password };
      const res = await axios.post(`${import.meta.env.VITE_API_URL}${endpoint}`, payload);
      localStorage.setItem('aiml_token', res.data.token);
      localStorage.setItem('aiml_user', JSON.stringify(res.data.user));
      onAuthSuccess(res.data.user, res.data.token);
      setForm({ name: '', email: '', password: '' });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1a1c24] border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-2xl font-extrabold text-white mb-1">
          {isRegister ? 'Create Free Account' : 'Welcome Back'}
        </h2>
        <p className="text-xs text-slate-400 mb-5">
          Track your 30 AI & ML courses and save project source code to your profile.
        </p>

        {error && (
          <div className="mb-4 p-2.5 rounded bg-red-950/60 border border-red-700 text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-lg bg-[#1F2833] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00e676]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-[#1F2833] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00e676]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2 rounded-lg bg-[#1F2833] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#00e676]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#00e676] text-slate-950 font-bold text-sm hover:opacity-90 transition cursor-pointer"
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-4">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-[#66FCF1] font-semibold hover:underline cursor-pointer"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
}