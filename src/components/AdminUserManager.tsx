'use client';

import { updateUserRole, toggleUserStatus } from '@/app/admin/actions';
import { User, Shield, ShieldAlert, Ban, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';

export default function AdminUserManager({ users }: { users: any[] }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleRoleChange = async (userId: string, newRole: string) => {
    setLoadingId(userId);
    try {
      await updateUserRole(userId, newRole);
    } catch (err) {
      alert('Failed to update role');
    } finally {
      setLoadingId(null);
    }
  };

  const handleStatusToggle = async (userId: string, currentStatus: string) => {
    setLoadingId(userId);
    try {
      await toggleUserStatus(userId, currentStatus);
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-500" />
          Registered Users
        </h3>
        <span className="text-[10px] bg-indigo-50 text-indigo-600 font-black px-2 py-1 rounded-full uppercase">
          {users.length} Total
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">User</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Role</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                      {u.name?.charAt(0) || u.email.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{u.name || 'No Name'}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <select 
                    value={u.role} 
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    disabled={loadingId === u.id}
                    className="text-xs font-bold bg-white border border-gray-200 rounded-lg p-1.5 outline-none focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50 capitalize"
                  >
                    <option value="customer">Customer</option>
                    <option value="seller">Seller</option>
                    <option value="delivery">Delivery</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider
                    ${u.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {u.status === 'active' ? <CheckCircle2 className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                    {u.status}
                  </span>
                </td>
                <td className="p-4">
                  <button 
                    onClick={() => handleStatusToggle(u.id, u.status)}
                    disabled={loadingId === u.id}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-all disabled:opacity-50
                      ${u.status === 'active' ? 'text-red-500 hover:text-red-600' : 'text-green-500 hover:text-green-600'}`}
                  >
                    {u.status === 'active' ? (
                      <><Ban className="w-4 h-4" /> Suspend</>
                    ) : (
                      <><CheckCircle2 className="w-4 h-4" /> Activate</>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
