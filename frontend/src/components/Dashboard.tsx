import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Terminal, Code2, GitCommit, Zap, TrendingUp } from 'lucide-react';
import { User } from '../App';

type Stat = {
  id: number;
  project_name: string;
  commits: number;
  lines_of_code: number;
  date: string;
};

export default function Dashboard({ user }: { user: User }) {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  const totalCommits = stats.reduce((acc, s) => acc + s.commits, 0);
  const totalLOC = stats.reduce((acc, s) => acc + s.lines_of_code, 0);

  return (
    <div className="bento-grid">
      {/* User Info Card */}
      <div className="bento-card col-span-1">
        <div className="card-title">Primary Identity <span>•••</span></div>
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">{user.email.split('@')[0]}</h2>
          <p className="font-mono text-[10px] text-text-secondary truncate">{user.id}</p>
          <p className="text-sm text-text-secondary mt-2">{user.email}</p>
        </div>
      </div>

      {/* Auth Status Card */}
      <div className="bento-card col-span-1">
        <div className="card-title">Auth State <span>Verified</span></div>
        <div className="flex flex-col gap-2">
          <div className="text-2xl font-bold">Active</div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <span className="w-2 h-2 bg-accent-green rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            Session: 0x{user.id.slice(0, 5)}...
          </div>
          <div className="text-[10px] text-accent-purple font-bold mt-2">JWT / Session Cookie Matched</div>
        </div>
      </div>

      {/* Stats Hero Card */}
      <div className="bento-card col-span-2 row-span-2 bg-gradient-to-br from-card to-bg relative overflow-hidden">
        <div className="card-title">Project Performance <span className="text-accent-blue">Live</span></div>
        <div className="flex-1 min-h-[200px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="project_name" hide />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                itemStyle={{ color: '#3b82f6' }}
              />
              <Bar dataKey="commits" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4">
          <div className="text-sm font-bold">Compute Usage History</div>
          <p className="text-[10px] text-text-secondary">Querying SQL Database via Python API</p>
        </div>
        <div className="absolute bottom-4 right-4 text-[10px] text-white/10 font-mono">Instance: py-prod-01</div>
      </div>

      {/* API Logs Card */}
      <div className="bento-card col-span-2 font-mono text-[10px]">
        <div className="card-title">Real-time Backend Logs (FastAPI)</div>
        <div className="space-y-1.5">
          <div className="flex gap-3 border-b border-border pb-1.5">
            <span className="text-accent-purple font-bold">GET</span>
            <span className="text-text-primary">/api/stats</span>
            <span className="text-accent-green ml-auto">200 OK</span>
          </div>
          <div className="flex gap-3 border-b border-border pb-1.5">
            <span className="text-accent-purple font-bold">POST</span>
            <span className="text-text-primary">/api/login</span>
            <span className="text-accent-green ml-auto">201 CREATED</span>
          </div>
          <div className="flex gap-3 border-b border-border pb-1.5">
            <span className="text-accent-purple font-bold">GET</span>
            <span className="text-text-primary">/api/me</span>
            <span className="text-accent-green ml-auto">200 OK</span>
          </div>
          <div className="flex gap-3">
            <span className="text-accent-purple font-bold">GET</span>
            <span className="text-text-primary">/api/admin/users</span>
            <span className="text-python-yellow ml-auto">101 SW</span>
          </div>
        </div>
      </div>

      {/* DB Health Card */}
      <div className="bento-card col-span-1">
        <div className="card-title">SQL Database <span>SQLite</span></div>
        <div className="flex flex-col items-center justify-center flex-1 py-2">
          <div className="text-3xl font-light">99.99%</div>
          <div className="text-[10px] text-text-secondary uppercase tracking-widest mt-1">Uptime SLA</div>
        </div>
        <div className="mt-auto pt-3 border-t border-border text-[10px] text-text-secondary flex justify-between">
          <span>Rows: {totalLOC.toLocaleString()}</span>
          <span>Size: 12MB</span>
        </div>
      </div>

      {/* QuickSight Card */}
      <div className="bento-card col-span-1">
        <div className="card-title">Quicksight Report</div>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-dashed border-border rounded-full flex items-center justify-center text-border font-bold text-xs">
            QS
          </div>
        </div>
        <button className="w-full bg-accent-blue hover:bg-accent-blue/90 text-white text-[10px] font-bold py-2 rounded-lg transition-all mt-4">
          Open Report
        </button>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/[0.07] transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Live</span>
      </div>
      <h3 className="text-gray-400 text-sm mb-1">{label}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-black">{value}</span>
      </div>
      <p className="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
        <TrendingUp size={12} className="text-green-500" />
        {trend}
      </p>
    </div>
  );
}

import { BarChart3 } from 'lucide-react';
