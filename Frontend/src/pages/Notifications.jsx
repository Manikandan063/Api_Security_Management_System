import React, { useState, useEffect } from 'react';
import { Bell, ShieldAlert, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import api from '../services/api';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        setNotifications(res.data);
      } catch (error) {
        // error handled
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'alert': return <ShieldAlert className="w-5 h-5 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'success': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBg = (type) => {
    switch (type) {
      case 'alert': return 'bg-red-50 border-red-100';
      case 'warning': return 'bg-amber-50 border-amber-100';
      case 'success': return 'bg-emerald-50 border-emerald-100';
      default: return 'bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">Alerts, warnings, and system events.</p>
        </div>
        <button className="text-sm font-medium text-primary hover:text-primary-dark">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
            <Bell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-500">You're all caught up! No new notifications.</p>
          </div>
        ) : (
          notifications.map((note) => (
            <div 
              key={note.id} 
              className={`p-4 rounded-2xl border ${note.read ? 'bg-white border-slate-100' : getBg(note.type)} flex gap-4 transition-colors`}
            >
              <div className="mt-1 flex-shrink-0">
                {getIcon(note.type)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className={`font-semibold ${note.read ? 'text-slate-700' : 'text-slate-900'}`}>
                    {note.title}
                  </h3>
                  <span className="text-xs text-slate-400 whitespace-nowrap ml-4">
                    {new Date(note.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className={`text-sm mt-1 ${note.read ? 'text-slate-500' : 'text-slate-700'}`}>
                  {note.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
