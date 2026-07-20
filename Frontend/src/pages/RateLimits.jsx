import React, { useState, useEffect } from 'react';
import { Plus, ShieldAlert, Edit2, Trash2, Shield, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function RateLimits() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [applications, setApplications] = useState([]);
  const [selectedAppId, setSelectedAppId] = useState('');
  const [rules, setRules] = useState([]);

  // Fetch applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications');
        setApplications(res.data);
        if (res.data.length > 0) {
          setSelectedAppId(res.data[0].id);
        }
      } catch (error) {
        console.error('Failed to load applications');
      }
    };
    fetchApplications();
  }, []);

  // Generate deterministic mock rules based on the selected app ID
  useEffect(() => {
    if (selectedAppId) {
      // Use the last character of the ID to generate a different number of rules (2 to 5)
      const charCode = selectedAppId.charCodeAt(selectedAppId.length - 1) || 0;
      const numRules = (charCode % 4) + 2; 
      
      const allMockRules = [
        { id: 1, name: 'Standard Tier', api: 'Global (*)', maxRequests: 100, timeWindow: '1 minute', blockDuration: '5 minutes', status: 'active' },
        { id: 2, name: 'Strict Login', api: '/auth/login', maxRequests: 5, timeWindow: '15 minutes', blockDuration: '1 hour', status: 'active' },
        { id: 3, name: 'Webhooks', api: '/api/webhooks/*', maxRequests: 50, timeWindow: '1 second', blockDuration: 'None', status: 'disabled' },
        { id: 4, name: 'File Uploads', api: '/api/v1/uploads', maxRequests: 20, timeWindow: '1 hour', blockDuration: '30 minutes', status: 'active' },
        { id: 5, name: 'Checkout API', api: '/api/v1/checkout', maxRequests: 10, timeWindow: '1 minute', blockDuration: '10 minutes', status: 'active' },
      ];

      // Slice different rules for different apps
      const offset = charCode % 5;
      const appRules = [];
      for(let i=0; i<numRules; i++) {
        appRules.push({
          ...allMockRules[(offset + i) % 5],
          id: `${selectedAppId}-${i}` // unique ID for toggling
        });
      }
      setRules(appRules);
    } else {
      setRules([]);
    }
  }, [selectedAppId]);

  const toggleStatus = (id) => {
    setRules(rules.map(rule => {
      if (rule.id === id) {
        const newStatus = rule.status === 'active' ? 'disabled' : 'active';
        toast.success(`Rule ${newStatus} successfully`);
        return { ...rule, status: newStatus };
      }
      return rule;
    }));
  };

  const filteredRules = rules.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.api.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rate Limits</h1>
          <p className="text-sm text-slate-500 mt-1">Configure rate limiting rules to protect your APIs from abuse.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={selectedAppId}
            onChange={(e) => setSelectedAppId(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm font-medium text-slate-700 min-w-[200px]"
          >
            {applications.length === 0 ? (
              <option value="">Loading Apps...</option>
            ) : (
              applications.map(app => (
                <option key={app.id} value={app.id}>{app.name}</option>
              ))
            )}
          </select>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl font-medium hover:bg-primary-dark transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Rule
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-soft border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search rules..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Rule Name</th>
                <th className="px-6 py-4">Target API</th>
                <th className="px-6 py-4">Max Requests</th>
                <th className="px-6 py-4">Time Window</th>
                <th className="px-6 py-4">Block Duration</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-slate-400" />
                      {rule.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-600 text-xs">
                    {rule.api}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">
                    {rule.maxRequests}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {rule.timeWindow}
                  </td>
                  <td className="px-6 py-4 text-red-600 font-medium">
                    {rule.blockDuration}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${rule.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-800'} capitalize`}>
                      {rule.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => toggleStatus(rule.id)}
                      className={`text-xs font-medium mr-4 ${rule.status === 'active' ? 'text-slate-500 hover:text-slate-700' : 'text-emerald-600 hover:text-emerald-800'}`}
                    >
                      {rule.status === 'active' ? 'Disable' : 'Enable'}
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-red-500 transition-colors ml-2">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Create Rate Limit Rule</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">&times;</button>
            </div>
            <div className="p-6 text-center text-slate-500">
              <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p>Dynamic rate limit rule creation requires the Advanced Gateway Plugin.</p>
              <button onClick={() => setShowModal(false)} className="mt-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
