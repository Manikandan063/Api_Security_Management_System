import React, { useState, useEffect } from 'react';
import { Search, Activity, Filter, Download, FileJson } from 'lucide-react';
import api from '../services/api';

export default function Monitoring() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const appsRes = await api.get('/applications');
        setApplications(appsRes.data);
        
        if (appsRes.data.length > 0) {
          const defaultAppId = appsRes.data[0].id;
          setSelectedApp(defaultAppId);
          fetchLogs(defaultAppId);
        } else {
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const fetchLogs = async (appId) => {
    try {
      setLoading(true);
      const res = await api.get(`/request-logs?applicationId=${appId}`);
      setLogs(res.data.logs || []);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const handleAppChange = (e) => {
    const appId = e.target.value;
    setSelectedApp(appId);
    fetchLogs(appId);
  };

  const getMethodColor = (method) => {
    const colors = {
      GET: 'bg-blue-100 text-blue-700',
      POST: 'bg-emerald-100 text-emerald-700',
      PUT: 'bg-amber-100 text-amber-700',
      DELETE: 'bg-red-100 text-red-700',
      PATCH: 'bg-purple-100 text-purple-700'
    };
    return colors[method] || 'bg-slate-100 text-slate-700';
  };

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'text-emerald-600 bg-emerald-50';
    if (status >= 400 && status < 500) return 'text-amber-600 bg-amber-50';
    if (status >= 500) return 'text-red-600 bg-red-50';
    return 'text-slate-600 bg-slate-50';
  };

  const filteredLogs = logs.filter(log => 
    log.endpoint?.toLowerCase().includes(search.toLowerCase()) || 
    log.ipAddress?.includes(search)
  );

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">API Monitoring</h1>
          <p className="text-sm text-slate-500 mt-1">Live traffic logs and security monitoring for your APIs.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors shadow-sm text-sm">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-soft border border-slate-100 overflow-hidden flex flex-col h-[calc(100vh-220px)]">
        {/* Filters Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center gap-4 bg-slate-50/50">
          <div className="relative flex-1 min-w-[250px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by endpoint or IP..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm bg-white"
            />
          </div>
          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={selectedApp}
              onChange={handleAppChange}
              className="px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm bg-white min-w-[200px]"
            >
              <option value="" disabled>Select Application</option>
              {applications.map(app => (
                <option key={app.id} value={app.id}>{app.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table Container - Scrollable */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white sticky top-0 z-10 text-slate-500 font-medium border-b border-slate-100 shadow-sm">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Method & Endpoint</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Response Time</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 bg-white">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    Loading logs...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-slate-500">
                    <Activity className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                    <p>No request logs found for this application.</p>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-3 text-slate-600 font-mono text-xs">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getMethodColor(log.method)}`}>
                          {log.method}
                        </span>
                        <span className="font-mono text-slate-700 truncate max-w-[300px]">
                          {log.endpoint}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusColor(log.statusCode)}`}>
                        {log.statusCode}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-600">
                      {log.responseTimeMs} ms
                    </td>
                    <td className="px-6 py-3 font-mono text-xs text-slate-600">
                      {log.ipAddress}
                    </td>
                    <td className="px-6 py-3">
                      <button 
                        onClick={() => setSelectedLog(log)}
                        className="p-1.5 text-slate-400 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <FileJson className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* JSON View Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileJson className="w-5 h-5 text-primary" />
                Request Details
              </h3>
              <button onClick={() => setSelectedLog(null)} className="text-slate-400 hover:text-slate-600">
                &times;
              </button>
            </div>
            <div className="p-6 overflow-auto bg-slate-900 text-slate-300 font-mono text-sm">
              <pre className="whitespace-pre-wrap break-all">
                {JSON.stringify(selectedLog, null, 2)}
              </pre>
            </div>
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50">
              <button 
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
