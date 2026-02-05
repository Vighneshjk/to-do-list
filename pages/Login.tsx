
import React from 'react';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { api as mockApi } from '../services/api';

interface LoginProps {
  onSuccess: (user: any, token: string) => void;
  onNavigateToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onSuccess, onNavigateToRegister }) => {
  const [email, setEmail] = React.useState('admin@taskpro.com');
  const [password, setPassword] = React.useState('admin123');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await mockApi.auth.login(email, password);
      onSuccess(res.user, res.token);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-center p-12 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img
            src="/login-bg.png"
            alt="Dashboard Preview"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-black/50 to-black/80 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-md text-white">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center font-bold text-3xl mb-8 border border-white/20 shadow-2xl ring-1 ring-white/10">
            S
          </div>
          <h1 className="text-5xl font-bold mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
            Streamline your workflow effortlessly.
          </h1>
          <p className="text-blue-100/90 text-lg leading-relaxed mb-8 font-light">
            Manage tasks, collaborate with your team, and track progress with our performance-first modern productivity tool.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-12 lg:p-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-blue-500/5 to-transparent lg:hidden" />

        <div className="w-full max-w-sm mx-auto relative z-10">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-500/20">S</div>
            <h1 className="text-xl font-bold text-white">SmartTask</h1>
          </div>

          <h2 className="text-3xl font-bold mb-2 text-white tracking-tight">Welcome Back</h2>
          <p className="text-slate-400 mb-8">Please enter your details to sign in.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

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
                  placeholder="emailaddress"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between ml-1">
                <label className="block text-sm font-medium text-slate-400">Password</label>
                <button type="button" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot Password?</button>
              </div>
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
              className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <>Sign In <ArrowRight size={20} /></>}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-400 text-sm">
            Don't have an account?{' '}
            <button onClick={onNavigateToRegister} className="text-blue-400 font-bold hover:text-blue-300 transition-colors">
              Create an account
            </button>
          </p>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-xs text-slate-500 text-center uppercase tracking-widest font-bold mb-4">Or continue with</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-all group">
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5 grayscale opacity-70 group-hover:opacity-100 transition-all" />
                <span className="text-sm font-medium text-slate-300 group-hover:text-white">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-all group">
                <img src="https://github.com/favicon.ico" className="w-5 h-5 grayscale opacity-70 group-hover:opacity-100 transition-all invert" />
                <span className="text-sm font-medium text-slate-300 group-hover:text-white">Github</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Login;
