import React, { useEffect, useState } from 'react';
import { AppWindow, Activity, ShieldAlert, Ban, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

const mockChartData = [
  { time: '00:00', requests: 1200 },
  { time: '04:00', requests: 900 },
  { time: '08:00', requests: 2500 },
  { time: '12:00', requests: 3800 },
  { time: '16:00', requests: 3100 },
  { time: '20:00', requests: 2800 },
  { time: '24:00', requests: 1500 },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);
  const [selectedAppId, setSelectedAppId] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await api.get('/applications');
        setApplications(res.data || []);
      } catch (error) {
        console.error("Failed to fetch applications");
      }
    };
    fetchApps();
  }, []);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const url = selectedAppId ? `/dashboard/summary?appId=${selectedAppId}` : '/dashboard/summary';
        const res = await api.get(url);
        setData(res.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [selectedAppId]);

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  const kpis = [
    {
      title: 'Active Users',
      value: data?.totalApplications || 0,
      trend: '+12.5%',
      isPositive: true,
      icon: AppWindow,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Requests (24h)',
      value: data?.totalRequests24h?.toLocaleString() || 0,
      trend: '+5.2%',
      isPositive: true,
      icon: Activity,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      title: 'Active API Keys',
      value: data?.activeApiKeys || 0,
      trend: '-2.4%',
      isPositive: false,
      icon: ShieldAlert,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      title: 'Blocked IPs',
      value: data?.totalBlockedIPs || 0,
      trend: '+18.1%',
      isPositive: true,
      icon: Ban,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Dashboard Overview</h1>
          <p className="text-sm text-text-secondary mt-1">Monitor your API traffic and security metrics.</p>
        </div>
        
        <div className="w-full sm:w-64">
          <select 
            value={selectedAppId} 
            onChange={(e) => setSelectedAppId(e.target.value)}
            className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
          >
            <option value="">All Websites</option>
            {applications.map(app => (
              <option key={app.id} value={app.id}>{app.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.title} className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-card border border-border`}>
                  <Icon className={`w-6 h-6 ${kpi.isPositive ? 'text-primary' : 'text-danger'}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${kpi.isPositive ? 'text-success' : 'text-danger'}`}>
                  {kpi.isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {kpi.trend}
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-text-secondary">{kpi.title}</h3>
                <p className="text-3xl font-bold text-text-primary mt-1">{kpi.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="glass-card p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-text-primary">Request Traffic (24h)</h3>
          <p className="text-sm text-text-muted">Total API requests processed across all applications.</p>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data?.chartData || mockChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dx={-10} allowDecimals={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', color: '#0F172A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ color: '#4F46E5' }}
              />
              <Area type="monotone" dataKey="requests" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorRequests)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
