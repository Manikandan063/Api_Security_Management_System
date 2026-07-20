import React, { useState, useEffect } from 'react';
import { Plus, Key, Copy, CheckCircle2, Loader2, Search, ShieldAlert } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function ApiKeys() {
  const [apiKeys, setApiKeys] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  
  // New Key State
  const [generatedKey, setGeneratedKey] = useState(null);
  const [viewingKey, setViewingKey] = useState(null); 
  const [formData, setFormData] = useState({ name: '', applicationId: '' });
  const [confirmAction, setConfirmAction] = useState(null); // { type: 'delete' | 'deactivate', id: string }

  const fetchData = async () => {
    try {
      setLoading(true);
      const [keysRes, appsRes] = await Promise.all([
        api.get('/api-keys'),
        api.get('/applications')
      ]);
      setApiKeys(keysRes.data);
      setApplications(appsRes.data);
    } catch (error) {
      // Interceptor handles error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/api-keys', formData);
      setGeneratedKey(res.data.key);
      toast.success('API Key generated successfully');
      fetchData(); // Refresh list
    } catch (error) {
      // Error handled
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const closeAndResetModal = () => {
    setShowModal(false);
    setGeneratedKey(null);
    setFormData({ name: '', applicationId: '' });
  };

  const handleDeactivate = (id) => {
    setConfirmAction({ type: 'deactivate', id });
  };

  const handleDelete = (id) => {
    setConfirmAction({ type: 'delete', id });
  };

  const executeConfirmAction = async () => {
    if (!confirmAction) return;
    const { type, id } = confirmAction;
    try {
      if (type === 'deactivate') {
        await api.patch(`/api-keys/${id}/revoke`);
        toast.success('API Key deactivated successfully');
      } else if (type === 'delete') {
        await api.delete(`/api-keys/${id}`);
        toast.success('API Key deleted successfully');
      }
      fetchData();
    } catch (error) {
      // Error handled
    } finally {
      setConfirmAction(null);
    }
  };

  const filteredKeys = apiKeys.filter(k => k.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">API Keys</h1>
          <p className="text-sm text-slate-500 mt-1">Manage integration keys for your applications.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl font-medium hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Generate New Key
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-soft border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search keys..." 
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
                <th className="px-6 py-4">Key Name</th>
                <th className="px-6 py-4">Application</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Used</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filteredKeys.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <Key className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p>No API Keys found.</p>
                  </td>
                </tr>
              ) : (
                filteredKeys.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {item.application?.name || 'Unknown App'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'} capitalize`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {item.lastUsedAt ? new Date(item.lastUsedAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right flex items-center justify-end gap-3">
                      <button onClick={() => setViewingKey(item.key)} className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                        View
                      </button>
                      {item.status === 'active' && (
                        <button onClick={() => handleDeactivate(item.id)} className="text-sm font-medium text-amber-600 hover:text-amber-800 transition-colors">
                          Deactivate
                        </button>
                      )}
                      <button onClick={() => handleDelete(item.id)} className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Key Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">
                {generatedKey ? 'Your API Key' : 'Generate New Key'}
              </h3>
              <button onClick={closeAndResetModal} className="text-slate-400 hover:text-slate-600">
                &times;
              </button>
            </div>
            
            <div className="p-6">
              {generatedKey ? (
                <div className="space-y-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-amber-800 text-sm">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <p>Please copy this API key and store it securely. For security reasons, <strong>it will not be shown again.</strong></p>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      readOnly 
                      value={generatedKey}
                      className="w-full px-3 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm text-slate-800 focus:outline-none"
                    />
                    <button 
                      onClick={() => copyToClipboard(generatedKey)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button 
                      onClick={closeAndResetModal}
                      className="flex-1 flex justify-center items-center gap-2 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Done
                    </button>
                    <button 
                      onClick={() => {
                        setGeneratedKey(null);
                        setFormData({ name: '', applicationId: '' });
                      }}
                      className="flex-1 flex justify-center items-center gap-2 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-xl transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                      Generate Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleGenerate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Key Name</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
                      placeholder="e.g. Prod Frontend Key"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Select Application</label>
                    <select 
                      required
                      value={formData.applicationId}
                      onChange={(e) => setFormData({...formData, applicationId: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm bg-white"
                    >
                      <option value="" disabled>Choose an application...</option>
                      {applications.map(app => (
                        <option key={app.id} value={app.id}>{app.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="pt-2 flex justify-end gap-3">
                    <button 
                      type="button" 
                      onClick={closeAndResetModal}
                      className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={!formData.applicationId || !formData.name}
                      className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Generate Key
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* View Existing Key Modal Overlay */}
      {viewingKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">View API Key</h3>
              <button onClick={() => setViewingKey(null)} className="text-slate-400 hover:text-slate-600">
                &times;
              </button>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="text" 
                    readOnly 
                    value={viewingKey}
                    className="w-full px-3 py-3 pr-12 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm text-slate-800 focus:outline-none"
                  />
                  <button 
                    onClick={() => copyToClipboard(viewingKey)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <button 
                  onClick={() => setViewingKey(null)}
                  className="w-full mt-4 flex justify-center items-center gap-2 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-dark rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Custom Confirmation Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <ShieldAlert className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 text-center mb-2">
                {confirmAction.type === 'delete' ? 'Delete API Key?' : 'Deactivate API Key?'}
              </h3>
              <p className="text-sm text-slate-500 text-center mb-6">
                {confirmAction.type === 'delete' 
                  ? 'Are you sure you want to permanently delete this API key? This action cannot be undone.' 
                  : 'Are you sure you want to deactivate this API key? It will instantly break any applications currently using it.'}
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setConfirmAction(null)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={executeConfirmAction}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                >
                  {confirmAction.type === 'delete' ? 'Delete' : 'Deactivate'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
