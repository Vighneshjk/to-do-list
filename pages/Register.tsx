import React from 'react';
import { User, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { api as mockApi } from '../services/api';

interface RegisterProps {
  onSuccess: (user: any, token: string) => void;
  onNavigateToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onSuccess, onNavigateToLogin }) => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await mockApi.auth.register(name, email, password);
      alert('Registration successful! Please log in.');
      onNavigateToLogin();
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-center p-12 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img
            src="/register-bg.png"
            alt="Collaboration Preview"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-black/50 to-black/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-md text-white">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center font-bold text-3xl mb-8 border border-white/20 shadow-2xl ring-1 ring-white/10">
            S
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-200">
            Join the future of productivity.
          </h1>
          <p className="text-indigo-100/90 text-lg leading-relaxed mb-8 font-light">
            Create an account to unlock powerful tools, real-time collaboration, and seamless project management.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-12 lg:p-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-indigo-500/5 to-transparent lg:hidden" />

        <div className="w-full max-w-sm mx-auto relative z-10">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20">S</div>
            <h1 className="text-xl font-bold text-white">SmartTask</h1>
          </div>

          <h2 className="text-3xl font-bold mb-2 text-white tracking-tight">Create an account</h2>
          <p className="text-slate-400 mb-8">Start organizing your tasks easily today.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-400 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10" size={20} />
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full input-glass !pl-12 relative z-0"
                  placeholder="Name"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10" size={20} />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full input-glass !pl-12 relative z-0"
                  placeholder="email"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-400 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors z-10" size={20} />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full input-glass !pl-12 relative z-0"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 mt-4"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <>Create Account <ArrowRight size={20} /></>}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-400 text-sm">
            Already have an account?{' '}
            <button onClick={onNavigateToLogin} className="text-blue-400 font-bold hover:text-blue-300 transition-colors">
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
