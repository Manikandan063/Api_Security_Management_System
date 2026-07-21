import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, AppWindow, Key, Link2, Activity, List, ShieldAlert, Ban, BarChart3, FileText, Bell, Settings, LogOut, Menu, X, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

const sidebarLinks = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Applications', path: '/applications', icon: AppWindow },
  { name: 'API Keys', path: '/api-keys', icon: Key },
  { name: 'Integration', path: '/integration', icon: Link2 },
  { name: 'API Monitoring', path: '/monitoring', icon: Activity },
  { name: 'Request Logs', path: '/logs', icon: List },
  { name: 'Rate Limits', path: '/rate-limits', icon: ShieldAlert },
  { name: 'Blocked IPs', path: '/blocked-ips', icon: Ban },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Notifications', path: '/notifications', icon: Bell },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const userString = localStorage.getItem('user');
  const user = userString && userString !== 'undefined' ? JSON.parse(userString) : {};

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-background text-text-primary overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-30 bg-sidebar border-r border-border transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full",
        isCollapsed ? "w-[80px]" : "w-[280px]"
      )}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-border">
          <div 
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title="Toggle Sidebar"
          >
            <ShieldAlert className="w-6 h-6 text-primary shrink-0" />
            {!isCollapsed && <span className="text-xl font-bold text-text-primary whitespace-nowrap overflow-hidden transition-all duration-300">XTown ASD</span>}
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-text-muted hover:text-text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col justify-between h-[calc(100vh-4rem)]">
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 py-3 rounded-lg text-sm font-medium transition-colors border-l-4",
                    isActive 
                      ? "bg-primary/10 border-primary text-primary" 
                      : "border-transparent text-text-secondary hover:bg-hover hover:text-text-primary",
                    isCollapsed ? "justify-center px-0" : "px-4"
                  )}
                  title={isCollapsed ? link.name : undefined}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {!isCollapsed && <span className="whitespace-nowrap">{link.name}</span>}
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-border">
            <button 
              onClick={handleLogout}
              title={isCollapsed ? "Logout" : undefined}
              className={cn(
                "flex items-center gap-3 py-3 text-sm font-medium text-danger rounded-lg hover:bg-danger/10 transition-colors",
                isCollapsed ? "justify-center px-0 w-full" : "px-4 w-full"
              )}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Navbar */}
        <header className="flex items-center justify-between h-16 px-4 bg-navbar border-b border-border sm:px-6 lg:px-8">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 text-text-muted rounded-lg hover:bg-hover lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <button 
              onClick={() => window.location.reload()}
              title="Refresh Data"
              className="p-2 text-text-muted hover:text-text-primary hover:bg-hover rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button 
              onClick={() => navigate('/notifications')}
              className="relative p-2 text-text-muted hover:text-text-primary hover:bg-hover rounded-lg transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border border-navbar"></span>
            </button>
            <div 
              onClick={() => navigate('/settings')}
              className="flex items-center gap-3 pl-4 border-l border-border cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                {user.name?.charAt(0) || 'A'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-text-primary">{user.name || 'Admin'}</p>
                <p className="text-xs text-text-muted capitalize">{user.role || 'Super Admin'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
