import React, { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, ArrowRight, User as UserIcon, ShieldCheck } from 'lucide-react';
import { User } from '../App';

type AuthProps = {
  onLogin: (user: User, token: string) => void;
};

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      
      if (res.ok) {
        if (isLogin) {
          // For login, we get a token
          const meRes = await fetch('/api/me', {
            headers: { 'Authorization': `Bearer ${data.access_token}` }
          });
          const userData = await meRes.json();
          onLogin(userData, data.access_token);
        } else {
          setIsLogin(true);
          setError('Account created! Please log in.');
        }
      } else {
        setError(data.detail || 'Something went wrong');
      }
    } catch (err) {
      setError('Connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full">
      <div className="bg-card border border-border rounded-3xl p-10 shadow-2xl relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent-blue/10 blur-3xl rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent-purple/10 blur-3xl rounded-full" />

        <div className="relative">
          <div className="flex justify-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-[#3776ab] to-[#ffd43b] rounded-2xl flex items-center justify-center rotate-3 shadow-xl shadow-yellow-500/10">
              <span className="text-white font-black text-3xl">P</span>
            </div>
          </div>

          <h2 className="text-3xl font-black text-center mb-2 tracking-tight">
            {isLogin ? 'Candidate Login' : 'Candidate Signup'}
          </h2>
          <p className="text-text-secondary text-center mb-10 text-sm font-medium">
            {isLogin ? 'Access your application portal' : 'Start your journey with us'}
          </p>

          {error && (
            <div className={`p-4 rounded-xl text-xs font-bold mb-8 text-center uppercase tracking-widest ${error.includes('created') ? 'bg-accent-green/10 text-accent-green border border-accent-green/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black/40 border border-border rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent-blue/50 transition-all text-sm"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-border rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent-blue/50 transition-all text-sm"
                  placeholder="candidate@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">Secret Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/40 border border-border rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent-blue/50 transition-all text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent-blue hover:bg-accent-blue/90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-accent-blue/20 disabled:opacity-50 mt-4"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Register Now'}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-border flex flex-col gap-4 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-xs font-bold text-text-secondary hover:text-white transition-colors uppercase tracking-widest"
            >
              {isLogin ? "New Candidate? Register" : "Already applied? Login"}
            </button>
            <div className="flex items-center gap-4">
              <div className="h-px bg-border flex-1" />
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Or</span>
              <div className="h-px bg-border flex-1" />
            </div>
            <button
              onClick={() => {
                setIsLogin(true);
                setEmail('admin@pyhub.com');
                setPassword('admin123');
              }}
              className="text-xs font-bold text-accent-purple hover:text-accent-purple/80 transition-colors uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <ShieldCheck size={14} />
              Admin Login (Demo)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
