import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Activity, TrendingUp, Users, ShieldAlert, Database, Map, Search, RefreshCw, Bell, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchAlerts, resolveAlert as resolveAlertApi } from '../services/api';
import GlobalSearch from './GlobalSearch';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await fetchAlerts();
        setAlerts(data);
      } catch (error) {
        console.error('Failed to load alerts', error);
      }
    };
    loadAlerts();
    const interval = setInterval(loadAlerts, 60000);
    return () => clearInterval(interval);
  }, []);

  const resolveAlert = async (id) => {
    try {
      await resolveAlertApi(id);
      setAlerts(alerts.map(a => a.id === id ? { ...a, resolved: true } : a));
    } catch (error) {
      console.error('Failed to resolve alert', error);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };
  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">CEIE Nigeria</div>
        </div>
        <div className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
            <Activity size={18} /> Overview
          </NavLink>
          <NavLink to="/economic" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <TrendingUp size={18} /> Economic Intel
          </NavLink>
          <NavLink to="/cooperatives" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={18} /> Cooperatives
          </NavLink>
          <NavLink to="/fraud" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShieldAlert size={18} /> Fraud & Risk
          </NavLink>
          <NavLink to="/mdm" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Database size={18} /> IBM Match 360
          </NavLink>
          <NavLink to="/regional" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Map size={18} /> Regional Intel
          </NavLink>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="top-header">
          <div className="header-left">
            <div className="flex items-center">
              <span className="font-bold text-lg hidden sm:block">Community Economic Intelligence Command Center</span>
              <span className="font-bold text-lg sm:hidden">CEIE Command Center</span>
            </div>
            <div className="header-subtitle">Last updated: Just now</div>
          </div>
          <div className="header-actions">
            <GlobalSearch />
            <button className="icon-button" onClick={() => window.location.reload()}><RefreshCw size={20} /></button>
            <button className="icon-button relative" onClick={() => alert('Notifications coming soon')}>
              <Bell size={20} />
              {alerts && alerts.filter(a => !a.resolved).length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-danger rounded-full"></span>
              )}
            </button>
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-700">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-semibold">{user?.name || 'Admin User'}</div>
                <div className="text-xs text-secondary">{user?.role || 'Admin'}</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                {user?.name ? user.name.charAt(0) : 'A'}
              </div>
              <button onClick={handleLogout} className="icon-button ml-2 hover:text-danger" title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Area */}
        <div className="dashboard-area">
          <Outlet context={{ alerts, resolveAlert }} />
        </div>
      </div>
    </div>
  );
}
