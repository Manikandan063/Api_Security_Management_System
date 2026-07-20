import React, { useState, useEffect } from 'react';
import { ShieldAlert, Ban, Search, ShieldCheck } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function BlockedIPs() {
  const [blockedIps, setBlockedIps] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [formData, setFormData] = useState({ ipAddress: '', reason: '' });

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const appsRes = await api.get('/applications');
        setApplications(appsRes.data);
        if (appsRes.data.length > 0) {
          const defaultAppId = appsRes.data[0].id;
          setSelectedApp(defaultAppId);
          fetchBlockedIps(defaultAppId);
        } else {
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const fetchBlockedIps = async (appId) => {
    try {
      setLoading(true);
      const res = await api.get(`/blocked-ips?applicationId=${appId}`);
      setBlockedIps(res.data);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const handleAppChange = (e) => {
    const appId = e.target.value;
    setSelectedApp(appId);
    fetchBlockedIps(appId);
  };

  const handleBlock = async (e) => {
    e.preventDefault();
    if (!selectedApp) return toast.error('Please select an application first');
    try {
      await api.post('/blocked-ips', { ...formData, applicationId: selectedApp });
      toast.success('IP blocked successfully');
      setFormData({ ipAddress: '', reason: '' });
      fetchBlockedIps(selectedApp);
    } catch (error) {
      //
    }
  };

  const handleUnblock = async (id) => {
    try {
      await api.delete(`/blocked-ips/${id}`);
      toast.success('IP unblocked successfully');
      fetchBlockedIps(selectedApp);
    } catch (error) {
      //
    }
  };

  const filteredIps = blockedIps.filter(ip => ip.ipAddress?.includes(search));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Blocked IPs</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and whitelist restricted IP addresses.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Block New IP Form */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-soft border border-slate-100 p-6 h-fit">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="p-2 bg-red-100 rounded-lg text-red-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-900">Block New IP</h2>
          </div>
          
          <form onSubmit={handleBlock} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Select Application</label>
              <select 
                value={selectedApp}
                onChange={handleAppChange}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm bg-white"
              >
                <option value="" disabled>Choose an application...</option>
                {applications.map(app => (
                  <option key={app.id} value={app.id}>{app.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">IP Address</label>
              <input 
                required
                type="text"
                placeholder="192.168.1.100"
                value={formData.ipAddress}
                onChange={(e) => setFormData({...formData, ipAddress: e.target.value})}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Reason</label>
              <textarea 
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 text-sm resize-none"
                rows="3"
                placeholder="Repeated brute force attempts"
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={!selectedApp}
              className="w-full py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors disabled:opacity-50"
            >
              Block IP Address
            </button>
          </form>
        </div>

        {/* Blocked IPs Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-soft border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search blocked IPs..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">IP Address</th>
                  <th className="px-6 py-4">Reason</th>
                  <th className="px-6 py-4">Blocked Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                      Loading...
                    </td>
                  </tr>
                ) : filteredIps.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                      <Ban className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                      <p>No blocked IPs found for this application.</p>
                    </td>
                  </tr>
                ) : (
                  filteredIps.map((ip) => (
                    <tr key={ip.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono font-medium text-slate-900">
                        {ip.ipAddress}
                      </td>
                      <td className="px-6 py-4 text-slate-600 truncate max-w-[200px]">
                        {ip.reason || '-'}
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs">
                        {new Date(ip.createdAt).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleUnblock(ip.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Unblock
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
    </div>
  );
}
