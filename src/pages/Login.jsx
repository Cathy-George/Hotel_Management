import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Building2, KeyRound, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      // If remember me is checked, you'd handle persistent tokens in a real app
    } catch (err) {
      setError('Invalid email or password');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-primary/20 blur-[150px] mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-secondary/20 blur-[150px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] bg-[length:30px_30px] opacity-50"></div>
      </div>
      
      <div className="glass-card p-10 w-full max-w-md relative z-10 animate-slide-up">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center text-white shadow-glow mb-5 transform hover:scale-105 transition-transform duration-300">
            <Building2 size={32} />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">HotelAdmin</h2>
          <p className="text-text-muted mt-2 text-sm font-medium">Welcome back, please sign in</p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-start gap-3 animate-fade-in">
            <div className="w-1.5 h-full bg-red-500 rounded-full"></div>
            <p className="text-sm text-red-200">{error}</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-muted ml-1">Email Address</label>
            <div className="relative group">
              <input
                type="email"
                required
                className="input-field pl-11"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@hotel.com"
              />
              <Mail size={18} className="absolute left-4 top-3.5 text-slate-500 group-focus-within:text-brand-primary transition-colors" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="block text-sm font-medium text-text-muted">Password</label>
              <a href="#" className="text-xs font-semibold text-brand-primary hover:text-blue-400 transition-colors">Forgot password?</a>
            </div>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                required
                className="input-field pl-11 pr-11"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <KeyRound size={18} className="absolute left-4 top-3.5 text-slate-500 group-focus-within:text-brand-primary transition-colors" />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-slate-500 hover:text-text-main transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center ml-1 pb-2">
            <input 
              type="checkbox" 
              id="remember" 
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-white/20 bg-dark-input text-brand-primary focus:ring-brand-primary/50 focus:ring-offset-dark-bg cursor-pointer"
            />
            <label htmlFor="remember" className="ml-2 text-sm text-text-muted cursor-pointer">Remember me for 30 days</label>
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary group relative overflow-hidden disabled:opacity-70 disabled:hover:translate-y-0"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span className="relative flex items-center justify-center gap-2">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
