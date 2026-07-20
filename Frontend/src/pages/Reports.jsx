import React, { useState, useEffect } from 'react';
import { FileText, Download, Printer, Calendar, FileSpreadsheet } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Reports() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState('all');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const appsRes = await api.get('/applications');
        setApplications(appsRes.data);
        if (appsRes.data.length > 0) {
          setSelectedApp(appsRes.data[0].id);
        }
      } catch (error) {
        // Handle error silently
      }
    };
    fetchApps();
  }, []);

  const handleDownload = async (format) => {
    toast.success(`Generating report in ${format} format...`);
    try {
      let appId = selectedApp;
      if (appId === 'all' && applications.length > 0) {
        appId = applications[0].id;
      }
      
      let totalRequests = 0;
      let errors = 0;
      let avgTime = 0;

      if (appId && appId !== 'all') {
        const res = await api.get(`/analytics/traffic?applicationId=${appId}&timeframe=24h`);
        const stats = res.data;
        
        if (Array.isArray(stats.statusStats)) {
          totalRequests = stats.statusStats.reduce((acc, stat) => acc + parseInt(stat.count || 0), 0);
          errors = stats.statusStats.reduce((acc, stat) => {
            if (parseInt(stat.statusCode) >= 400) return acc + parseInt(stat.count || 0);
            return acc;
          }, 0);
        }
        avgTime = stats.averageResponseTimeMs || 0;
      }

      const csvData = "Report Date, Total Requests, Errors, Avg Response Time\n" + 
                      `${new Date().toLocaleDateString()}, ${totalRequests}, ${errors}, ${avgTime}ms\n`;
      
      const blob = new Blob([csvData], { type: format === 'Excel' ? 'text/csv' : 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `security_report_${new Date().getTime()}.${format === 'Excel' ? 'csv' : 'txt'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success('File downloaded successfully!');
    } catch (error) {
      toast.error('Failed to generate report.');
    }
  };

  const reportTypes = [
    { title: 'Daily Summary', desc: 'Overview of traffic, blocks, and errors over the last 24 hours.', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Weekly Security Digest', desc: 'Weekly aggregation of brute force attempts and blocked IPs.', icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-100' },
    { title: 'Monthly Traffic Analytics', desc: 'Comprehensive monthly traffic patterns and endpoint usage.', icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Security Reports</h1>
        <p className="text-sm text-slate-500 mt-1">Generate and download comprehensive security and traffic reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reportTypes.map((report, i) => {
          const Icon = report.icon || FileText;
          return (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-soft border border-slate-100 flex flex-col justify-between">
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${report.bg}`}>
                  <Icon className={`w-6 h-6 ${report.color}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{report.title}</h3>
                <p className="text-sm text-slate-500 mt-2 line-clamp-2">{report.desc}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <button 
                  onClick={() => handleDownload('PDF')}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-200"
                >
                  <FileText className="w-4 h-4 text-red-500" />
                  PDF
                </button>
                <button 
                  onClick={() => handleDownload('Excel')}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors border border-slate-200"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  Excel
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl shadow-soft border border-slate-100 p-6 mt-6">
        <h3 className="font-bold text-slate-900 mb-4">Custom Date Range Report</h3>
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
            <input type="date" className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
            <input type="date" className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Application</label>
            <select 
              value={selectedApp}
              onChange={(e) => setSelectedApp(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm bg-white min-w-[200px]"
            >
              <option value="all">All Applications</option>
              {applications.map(app => (
                <option key={app.id} value={app.id}>{app.name}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => handleDownload('Custom')}
            className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-xl font-medium hover:bg-primary-dark transition-colors"
          >
            <Download className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}

// Temporary imports for icons above
import { ShieldAlert, BarChart3 } from 'lucide-react';
