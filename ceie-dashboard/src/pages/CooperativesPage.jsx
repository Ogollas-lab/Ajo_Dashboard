import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { fetchCooperatives, fetchCooperativeSavingsTrend } from '../services/api';

export default function CooperativesPage() {
  const [cooperativesData, setCooperativesData] = useState([]);
  const [savingsTrend, setSavingsTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [coopData, trendData] = await Promise.all([
          fetchCooperatives(),
          fetchCooperativeSavingsTrend()
        ]);
        setCooperativesData(coopData);
        setSavingsTrend(trendData);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load cooperative intelligence. Please try again.');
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
          <span className="card-title">Cooperative Wealth Intelligence</span>
        </div>
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Total Cooperatives</div>
            <div className="text-2xl font-bold">{cooperativesData.length.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Active Members</div>
            <div className="text-2xl font-bold">
              {(cooperativesData.reduce((acc, curr) => acc + curr.members, 0) / 1000000).toFixed(2)}M
            </div>
          </div>
          <div>
            <div className="text-secondary text-sm">Total Savings</div>
            <div className="text-2xl font-bold">
              ₦{(cooperativesData.reduce((acc, curr) => acc + curr.savings, 0)).toFixed(1)}B
            </div>
          </div>
          <div>
            <div className="text-secondary text-sm">Loan Portfolio</div>
            <div className="text-2xl font-bold">
              ₦{(cooperativesData.reduce((acc, curr) => acc + curr.loans, 0)).toFixed(1)}B
            </div>
          </div>
        </div>

        <div style={{ height: '300px', marginBottom: '2rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={savingsTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
              <Bar dataKey="savings" fill="#3b82f6" name="Savings (Billion ₦)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Cooperative</th>
                <th>State</th>
                <th style={{ textAlign: 'right' }}>Members</th>
                <th style={{ textAlign: 'right' }}>Savings</th>
                <th>Risk</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {cooperativesData.length === 0 ? (
                <tr><td colSpan="6" className="text-center p-4">No cooperative data available.</td></tr>
              ) : cooperativesData.map(row => (
                <tr key={row.id} className="cursor-pointer hover:bg-slate-700/50" onClick={() => alert(`View Cooperative Details for ${row.name} coming soon`)}>
                  <td className="font-medium">{row.name}</td>
                  <td>{row.state}</td>
                  <td style={{ textAlign: 'right' }}>{row.members.toLocaleString()}</td>
                  <td style={{ textAlign: 'right' }}>{row.savings}</td>
                  <td>
                    <span className={`badge ${row.riskLevel === 'High' ? 'danger' : row.riskLevel === 'Medium' ? 'warning' : 'success'}`}>
                      {row.riskLevel}
                    </span>
                  </td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
