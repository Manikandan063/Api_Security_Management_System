import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';

import Applications from './pages/Applications';
import ApiKeys from './pages/ApiKeys';
import Integration from './pages/Integration';
import Monitoring from './pages/Monitoring';
import BlockedIPs from './pages/BlockedIPs';
import Analytics from './pages/Analytics';
import RateLimits from './pages/RateLimits';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import RequestLogs from './pages/RequestLogs';

// Mock Auth Guard
const RequireAuth = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="applications" element={<Applications />} />
          <Route path="api-keys" element={<ApiKeys />} />
          <Route path="integration" element={<Integration />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="blocked-ips" element={<BlockedIPs />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="rate-limits" element={<RateLimits />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
          <Route path="logs" element={<RequestLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
