import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { fetchFraudStats, fetchRecentFraudAlerts } from '../services/api';
import { fraudTrendData, riskDistribution } from '../mock/fraud';

export default function FraudRiskPage() {
  const [stats, setStats] = useState(null);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [statsData, alertsData] = await Promise.all([
          fetchFraudStats(),
          fetchRecentFraudAlerts()
        ]);
        setStats(statsData);
        setRecentAlerts(alertsData);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load fraud intelligence. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-64"><RefreshCw className="animate-spin text-primary" size={32} /></div>;
  }

  if (error) {
    return <div className="p-8 text-danger flex flex-col items-center"><AlertTriangle size={48} className="mb-4" />{error}</div>;
  }

  return (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Fraud & Financial Risk</span>
        </div>
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Active Fraud Alerts</div>
            <div className="text-2xl font-bold text-danger">{stats.activeAlerts}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">High Risk Customers</div>
            <div className="text-2xl font-bold">{stats.highRiskCustomers}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Suspicious Txns</div>
            <div className="text-2xl font-bold">{stats.suspiciousTransactions}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">KYC Quality</div>
            <div className="text-2xl font-bold text-success">{stats.kycQuality}</div>
          </div>
        </div>

        <div className="grid-container charts-grid">
          <div style={{ height: '300px' }}>
            <div className="text-sm font-semibold mb-2 text-secondary">Fraud Trend</div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fraudTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Line type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={3} name="Alerts" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div style={{ height: '300px' }} className="flex flex-col">
            <div className="text-sm font-semibold mb-2 text-secondary">Risk Distribution</div>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80}>
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold mb-4 text-secondary">Recent Alerts</div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Alert ID</th>
                  <th>Entity</th>
                  <th>Type</th>
                  <th>Risk</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAlerts.length === 0 ? (
                  <tr><td colSpan="6" className="text-center p-4">No recent alerts found.</td></tr>
                ) : recentAlerts.map(row => (
                  <tr key={row.id} className="cursor-pointer hover:bg-slate-700/50" onClick={() => alert(`View Alert Details for ${row.id} coming soon`)}>
                    <td className="font-medium">{row.id}</td>
                    <td>{row.entity}</td>
                    <td>{row.type}</td>
                    <td>
                      <span className={`badge ${row.risk === 'CRITICAL' ? 'danger' : row.risk === 'HIGH' ? 'warning' : row.risk === 'MEDIUM' ? 'warning' : 'success'}`}>
                        {row.risk}
                      </span>
                    </td>
                    <td className="text-secondary">{new Date(row.time).toLocaleString()}</td>
                    <td>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
