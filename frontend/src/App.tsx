/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { LogIn, UserPlus, LayoutDashboard, Settings, LogOut, ShieldCheck, BarChart3, Users } from 'lucide-react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import CandidateForm from './components/CandidateForm';

export type User = {
  id: string;
  email: string;
  name: string;
  role: 'candidate' | 'admin';
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'auth' | 'dashboard' | 'admin' | 'application'>('auth');

  useEffect(() => {
    if (token) {
      fetch('/api/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => {
          if (res.ok) return res.json();
          throw new Error('Unauthorized');
        })
        .then(data => {
          setUser(data);
          setView(data.role === 'admin' ? 'admin' : 'application');
        })
        .catch(() => {
          localStorage.removeItem('token');
          setToken(null);
          setView('auth');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const handleLogin = (userData: User, accessToken: string) => {
    localStorage.setItem('token', accessToken);
    setToken(accessToken);
    setUser(userData);
    setView(userData.role === 'admin' ? 'admin' : 'application');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setView('auth');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-text-primary font-sans flex overflow-hidden">
      {/* Sidebar */}
      {user && (
        <aside className="w-64 border-r border-border bg-black/20 backdrop-blur-xl flex flex-col p-6 gap-8 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#3776ab] to-[#ffd43b] rounded-lg shadow-lg shadow-yellow-500/10" />
            <span className="text-xl font-extrabold tracking-tight">PyHub Core</span>
          </div>

          <div className="flex flex-col gap-8">
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest px-3">System</h3>
              <nav className="space-y-1">
                {user.role === 'admin' ? (
                  <>
                    <button 
                      onClick={() => setView('admin')}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${view === 'admin' ? 'bg-card border border-border text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                      <ShieldCheck size={18} />
                      User Management
                    </button>
                    <button 
                      onClick={() => setView('dashboard')}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-card border border-border text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                      <BarChart3 size={18} />
                      System Stats
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => setView('application')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${view === 'application' ? 'bg-card border border-border text-white shadow-sm' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                  >
                    <LayoutDashboard size={18} />
                    Application
                  </button>
                )}
              </nav>
            </div>

            <div className="space-y-2">
              <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest px-3">Integrations</h3>
              <nav className="space-y-1">
                <div className="flex items-center gap-3 px-3 py-2 text-sm text-text-secondary opacity-50 cursor-not-allowed">
                  <BarChart3 size={18} />
                  Metabase
                </div>
                <div className="flex items-center gap-3 px-3 py-2 text-sm text-text-secondary opacity-50 cursor-not-allowed">
                  <Settings size={18} />
                  AWS Quicksight
                </div>
              </nav>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-border">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 bg-accent-blue/10 rounded-xl flex items-center justify-center text-accent-blue font-bold">
                {user.email[0].toUpperCase()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold truncate">{user.name || user.email.split('@')[0]}</span>
                <span className="text-[10px] text-accent-purple font-bold uppercase tracking-tighter">{user.role}</span>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </aside>
      )}

      <main className="flex-1 overflow-y-auto">
        {!user ? (
          <div className="h-full flex items-center justify-center p-8">
            <Auth onLogin={handleLogin} />
          </div>
        ) : (
          <div className="p-8 max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-text-secondary">Portal</span>
                <span className="text-border">/</span>
                <span className="font-bold capitalize">{view}</span>
                <span className="bg-accent-blue/10 text-accent-blue text-[10px] font-bold px-2 py-0.5 rounded border border-accent-blue/20">
                  UID-{user.id.split('-')[0].toUpperCase()}
                </span>
              </div>
              <div className="text-[11px] text-text-secondary flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-accent-green rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  Portal Online
                </span>
                <span className="h-3 w-px bg-border" />
                <span>Session: Active</span>
              </div>
            </header>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              {view === 'application' && <CandidateForm token={token!} />}
              {view === 'dashboard' && <Dashboard user={user} />}
              {view === 'admin' && user.role === 'admin' && <AdminDashboard />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

