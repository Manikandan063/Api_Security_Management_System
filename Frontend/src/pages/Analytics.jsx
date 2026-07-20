import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Clock, Activity, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import api from '../services/api';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const appsRes = await api.get('/applications');
        setApplications(appsRes.data);
        if (appsRes.data.length > 0) {
          const defaultAppId = appsRes.data[0].id;
          setSelectedApp(defaultAppId);
          fetchAnalytics(defaultAppId);
        } else {
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const fetchAnalytics = async (appId) => {
    try {
      setLoading(true);
      const res = await api.get(`/analytics/traffic?applicationId=${appId}&timeframe=24h`);
      setData(res.data);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  const handleAppChange = (e) => {
    const appId = e.target.value;
    setSelectedApp(appId);
    fetchAnalytics(appId);
  };

  // Format data for Recharts
  const statusData = Array.isArray(data?.statusStats) 
    ? data.statusStats.map(stat => ({
        name: String(stat.statusCode),
        requests: parseInt(stat.count || 0)
      })) 
    : [];

  const totalRequests = Array.isArray(data?.statusStats)
    ? data.statusStats.reduce((acc, stat) => acc + parseInt(stat.count || 0), 0)
    : 0;

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Deep dive into your API performance and security metrics.</p>
        </div>
        <select 
          value={selectedApp}
          onChange={handleAppChange}
          className="px-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm shadow-sm"
        >
          {applications.map(app => (
            <option key={app.id} value={app.id}>{app.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Requests (24h)</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {totalRequests.toLocaleString()}
            </h3>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Avg Response Time</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {Math.round(data?.averageResponseTimeMs || 0)} <span className="text-base font-normal text-slate-500">ms</span>
            </h3>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-xl text-purple-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Unique Endpoints</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {data?.topEndpoints?.length || 0}
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Codes Chart */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6">
          <h3 className="font-bold text-slate-900 mb-6">HTTP Status Codes</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} dx={-10} />
                <Tooltip cursor={{ fill: '#F8FAFC' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="requests" fill="#0066FF" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Endpoints List */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6">
          <h3 className="font-bold text-slate-900 mb-6">Top Endpoints (By Traffic)</h3>
          <div className="space-y-4">
            {data?.topEndpoints?.slice(0, 5).map((endpoint, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-slate-100 text-slate-500 text-xs flex items-center justify-center font-medium">
                    {i + 1}
                  </div>
                  <span className="font-mono text-sm text-slate-700 truncate max-w-[250px]">{endpoint.endpoint}</span>
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {parseInt(endpoint.count).toLocaleString()} reqs
                </div>
              </div>
            ))}
            {(!data?.topEndpoints || data.topEndpoints.length === 0) && (
              <div className="text-center text-slate-500 py-10">No endpoint data available</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
