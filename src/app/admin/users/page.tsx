"use client";

import AdminLayout from "@/components/portal/AdminLayout";
import { useState, useEffect } from "react";
import { Users, Search, Filter, MoreVertical, Shield, User as UserIcon, Mail, Calendar } from "lucide-react";
import { createClient } from "@/../supabase/client";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function fetchUsers() {
      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          user_profiles (role, city)
        `);
      
      if (data) setUsers(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-syne">User Management</h1>
            <p className="text-white/50 text-sm font-space">View and manage all platform users across all portals.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="text" 
                placeholder="Search users..." 
                className="bg-white/[0.05] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#00E676]/50 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 rounded-xl bg-white/[0.05] border border-white/10 hover:bg-white/10">
              <Filter className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>

        <div className="jagaruka-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                  <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Joined Date</th>
                  <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-white/30 font-space">Loading users...</td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-white/30 font-space">No users found.</td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E676]/20 to-[#4FC3F7]/20 flex items-center justify-center border border-white/10">
                            <UserIcon className="w-5 h-5 text-white/60" />
                          </div>
                          <div>
                            <div className="font-semibold text-sm">{user.name || "Anonymous"}</div>
                            <div className="text-xs text-white/40 font-mono-data">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          user.user_profiles?.[0]?.role === 'admin' ? 'bg-[#00E676]/10 text-[#00E676]' :
                          user.user_profiles?.[0]?.role === 'hospital' ? 'bg-[#FFB800]/10 text-[#FFB800]' :
                          'bg-[#4FC3F7]/10 text-[#4FC3F7]'
                        }`}>
                          {user.user_profiles?.[0]?.role || 'user'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-white/60 font-space">{user.user_profiles?.[0]?.city || "Not set"}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-white/60 font-space">{new Date(user.created_at).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-white/40" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
