import { useState, useEffect } from 'react';
import { Users, Search, ChevronRight } from 'lucide-react';

type UserData = {
  id: string;
  email: string;
  role: string;
  created_at: string;
};

type UserStat = {
  id: number;
  project_name: string;
  commits: number;
  lines_of_code: number;
};

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [candidateDetails, setCandidateDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/admin/users', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.json())
      .then(data => setUsers(data))
      .finally(() => setLoading(false));
  }, []);

  const handleUserClick = (user: UserData) => {
    setSelectedUser(user);
    fetch(`/api/admin/candidate-details/${user.id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => res.ok ? res.json() : null)
      .then(data => setCandidateDetails(data));
  };

  const filteredUsers = users.filter(u => u.email.toLowerCase().includes(search.toLowerCase()));

  if (loading) return null;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* User List Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
            <input 
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-border rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-accent-blue/50 transition-all text-sm"
            />
          </div>

          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border bg-white/5 flex items-center justify-between">
              <h3 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-2">
                <Users size={14} className="text-accent-blue" />
                User Directory
              </h3>
              <span className="text-[10px] font-mono text-text-secondary">{filteredUsers.length} Users</span>
            </div>
            <div className="max-h-[500px] overflow-y-auto divide-y divide-border">
              {filteredUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => handleUserClick(u)}
                  className={`w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all text-left group ${selectedUser?.id === u.id ? 'bg-accent-blue/5 border-l-2 border-accent-blue' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${u.role === 'admin' ? 'bg-accent-blue text-white' : 'bg-white/5 text-text-secondary'}`}>
                      {u.email[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{u.email.split('@')[0]}</p>
                      <p className="text-[10px] text-text-secondary uppercase tracking-widest">{u.role}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className={`text-border group-hover:text-white transition-colors ${selectedUser?.id === u.id ? 'text-accent-blue' : ''}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* User Details Bento Grid */}
        <div className="lg:col-span-8">
          {selectedUser ? (
            <div className="bento-grid">
              {/* Profile Card */}
              <div className="bento-card col-span-2">
                <div className="card-title">Primary Identity <span>•••</span></div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-accent-blue rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-accent-blue/20">
                    {selectedUser.email[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold truncate">{selectedUser.email}</h2>
                    <p className="font-mono text-[10px] text-text-secondary mt-1">{selectedUser.id}</p>
                  </div>
                </div>
              </div>

              {/* Auth State Card */}
              <div className="bento-card col-span-2">
                <div className="card-title">Auth State <span>Verified</span></div>
                <div className="flex flex-col gap-2">
                  <div className="text-2xl font-bold">Active</div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <span className="w-2 h-2 bg-accent-green rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    Joined {new Date(selectedUser.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Application Details Card */}
              <div className="bento-card col-span-4 row-span-3 bg-gradient-to-br from-card to-bg overflow-hidden">
                <div className="card-title">Application Details <span className="text-accent-blue">{candidateDetails?.application_id || 'Pending'}</span></div>
                {candidateDetails ? (
                  <div className="flex-1 overflow-y-auto pr-2 space-y-6 mt-4 custom-scrollbar">
                    <section className="space-y-3">
                      <h4 className="text-[10px] font-bold text-accent-blue uppercase tracking-widest border-b border-accent-blue/20 pb-1">Basic Info</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Post</p>
                          <p className="text-sm font-bold">{candidateDetails.post_applied_for || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Department</p>
                          <p className="text-sm font-bold">{candidateDetails.department || 'N/A'}</p>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[10px] font-bold text-accent-green uppercase tracking-widest border-b border-accent-green/20 pb-1">Personal & Contact</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Full Name</p>
                          <p className="text-sm font-bold">{candidateDetails.full_name || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">DOB</p>
                          <p className="text-sm font-bold">{candidateDetails.dob || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Mobile</p>
                          <p className="text-sm font-bold">{candidateDetails.mobile || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Category</p>
                          <p className="text-sm font-bold">{candidateDetails.category || 'N/A'}</p>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[10px] font-bold text-accent-purple uppercase tracking-widest border-b border-accent-purple/20 pb-1">Research & Publications</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Journal Papers</p>
                          <p className="text-sm font-bold">{candidateDetails.journal_papers_count || 0}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-secondary uppercase">Q1/Q2 Papers</p>
                          <p className="text-sm font-bold">{candidateDetails.q1_q2_papers_count || 0}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-[10px] text-text-secondary uppercase">Specialization</p>
                          <p className="text-sm font-bold">{candidateDetails.research_specialization || 'N/A'}</p>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h4 className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest border-b border-yellow-500/20 pb-1">Education History</h4>
                      {candidateDetails.education_json ? (
                        <div className="space-y-2">
                          {JSON.parse(candidateDetails.education_json).map((edu: any, i: number) => (
                            <div key={i} className="bg-white/5 p-2 rounded border border-border">
                              <p className="text-xs font-bold">{edu.degree} - {edu.discipline}</p>
                              <p className="text-[10px] text-text-secondary">{edu.institute} ({edu.year})</p>
                            </div>
                          ))}
                        </div>
                      ) : <p className="text-xs text-text-secondary italic">No education data</p>}
                    </section>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-text-secondary italic text-sm">
                    No application data submitted yet
                  </div>
                )}
              </div>

              {/* API Logs Card */}
              <div className="bento-card col-span-2 font-mono text-[10px]">
                <div className="card-title">Real-time Backend Logs</div>
                <div className="space-y-1.5 opacity-50">
                  <div className="flex gap-3 border-b border-border pb-1.5">
                    <span className="text-accent-purple font-bold">GET</span>
                    <span className="text-text-primary">/api/v1/user</span>
                    <span className="text-accent-green ml-auto">200</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-accent-purple font-bold">POST</span>
                    <span className="text-text-primary">/api/v1/sync</span>
                    <span className="text-accent-green ml-auto">201</span>
                  </div>
                </div>
              </div>

              {/* DB Health Card */}
              <div className="bento-card col-span-1">
                <div className="card-title">SQL DB <span>Postgres</span></div>
                <div className="flex flex-col items-center justify-center flex-1">
                  <div className="text-2xl font-light">99.98%</div>
                  <div className="text-[8px] text-text-secondary uppercase tracking-widest mt-1">Uptime</div>
                </div>
              </div>

              {/* QuickSight Card */}
              <div className="bento-card col-span-1">
                <div className="card-title">Quicksight</div>
                <button className="w-full bg-accent-blue text-white text-[10px] font-bold py-2 rounded-lg mt-auto">Open</button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-card border border-border border-dashed rounded-3xl text-text-secondary">
              <Users size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-bold">Select a user to view analytics</p>
              <p className="text-sm">Detailed project statistics will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
