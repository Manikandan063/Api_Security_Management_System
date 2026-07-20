import React, { useState } from 'react';
import { User, Lock, Shield, BellRing, Smartphone, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Settings updated successfully');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings & Profile</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account and platform preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 space-y-1">
          {[
            { id: 'general', label: 'General Profile', icon: User },
            { id: 'security', label: 'Security & Password', icon: Lock },
            { id: '2fa', label: 'Two-Factor Auth', icon: Smartphone },
            { id: 'notifications', label: 'Alert Preferences', icon: BellRing },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-white text-primary shadow-sm border border-slate-100' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-soft border border-slate-100 p-8">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold">
                  {user.name?.charAt(0) || 'A'}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{user.name || 'Admin User'}</h3>
                  <p className="text-slate-500 text-sm">{user.email || 'admin@xtown.com'}</p>
                  <p className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 capitalize">
                    Role: {user.role || 'Super Admin'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSave} className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input type="text" defaultValue={user.name} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input type="email" defaultValue={user.email} className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm bg-slate-50" readOnly />
                </div>
                <button type="submit" className="mt-4 px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark">
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 max-w-md">
              <h3 className="font-bold text-slate-900 text-lg pb-4 border-b border-slate-100">Change Password</h3>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                  <div className="relative">
                    <input type={showCurrentPassword ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
                    <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-500" onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
                      {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                  <div className="relative">
                    <input type={showNewPassword ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
                    <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-500" onClick={() => setShowNewPassword(!showNewPassword)}>
                      {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
                  <div className="relative">
                    <input type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-primary text-sm" />
                    <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-500" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="mt-4 px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark">
                  Update Password
                </button>
              </form>
            </div>
          )}

          {activeTab === '2fa' && (
            <div className="space-y-6">
              <h3 className="font-bold text-slate-900 text-lg pb-4 border-b border-slate-100">Two-Factor Authentication</h3>
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3">
                <Shield className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-900">2FA is currently disabled</p>
                  <p className="text-sm text-amber-700 mt-1">Enhance your account security by enabling Two-Factor Authentication via Authenticator App.</p>
                </div>
              </div>
              <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800">
                Enable 2FA
              </button>
            </div>
          )}
          
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="font-bold text-slate-900 text-lg pb-4 border-b border-slate-100">Alert Preferences</h3>
              <div className="space-y-4">
                {[
                  'Email alerts for Brute Force Attacks',
                  'Email alerts for Rate Limit Exceeded',
                  'Weekly PDF Digest',
                  'Push Notifications in Browser'
                ].map((item, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-primary focus:ring-primary rounded border-slate-300" />
                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                  </label>
                ))}
              </div>
              <button onClick={handleSave} className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark">
                Save Preferences
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
