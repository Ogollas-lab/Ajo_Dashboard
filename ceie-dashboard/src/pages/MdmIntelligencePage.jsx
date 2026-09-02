import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Database, RefreshCw, ShieldAlert, User, AlertTriangle } from 'lucide-react';
import { fetchMdmStats, fetchDataQualityMetrics } from '../services/api';

export default function MdmIntelligencePage() {
  const [stats, setStats] = useState(null);
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [statsData, metricsData] = await Promise.all([
          fetchMdmStats(),
          fetchDataQualityMetrics()
        ]);
        setStats(statsData);
        setMetrics(metricsData);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load MDM intelligence. Please try again.');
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
          <span className="card-title">Identity & MDM Intelligence (IBM Match 360 - Simulated Prototype)</span>
        </div>
        
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Golden Records</div>
            <div className="text-2xl font-bold">{stats.goldenRecords}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Matched</div>
            <div className="text-2xl font-bold text-success">{stats.matched}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Potential Matches</div>
            <div className="text-2xl font-bold text-warning">{stats.potentialMatches}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Duplicate Records</div>
            <div className="text-2xl font-bold text-danger">{stats.duplicateRecords}</div>
          </div>
        </div>

        <div className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 mb-6">
          <div className="text-sm font-semibold mb-4 text-secondary">Visual Pipeline</div>
          <div className="pipeline-container">
            <div className="pipeline-node"><div className="node-circle healthy"><Database size={20} /></div><span className="text-xs">Source Records</span></div>
            <div className="pipeline-line" />
            <div className="pipeline-node"><div className="node-circle healthy"><RefreshCw size={20} /></div><span className="text-xs">Matching</span></div>
            <div className="pipeline-line" />
            <div className="pipeline-node"><div className="node-circle healthy"><ShieldAlert size={20} /></div><span className="text-xs">Survivorship</span></div>
            <div className="pipeline-line" />
            <div className="pipeline-node"><div className="node-circle primary"><User size={20} /></div><span className="text-xs">Golden Record</span></div>
          </div>
        </div>

        <div className="grid-container charts-grid">
          <div style={{ height: '300px' }}>
            <div className="text-sm font-semibold mb-2 text-secondary">Data Quality Dimensions</div>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" />
                <YAxis dataKey="metric" type="category" stroke="#94a3b8" width={100} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Bar dataKey="score" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="p-4 border border-slate-700 rounded-lg">
              <div className="font-semibold mb-1 text-sm">Unresolved Entities</div>
              <div className="text-2xl font-bold text-warning">{stats.unresolved}</div>
              <div className="text-xs text-secondary mt-1">Requires manual steward review</div>
              <button className="btn btn-secondary mt-3 w-full" onClick={() => alert('IBM Match 360 Steward Portal integration coming soon')}>Open Steward Portal</button>
            </div>
            <div className="p-4 border border-slate-700 rounded-lg">
              <div className="font-semibold mb-1 text-sm">Data Governance Sync</div>
              <div className="text-2xl font-bold text-success">Healthy</div>
              <div className="text-xs text-secondary mt-1">Last synced 2 minutes ago</div>
              <button className="btn btn-secondary mt-3 w-full" onClick={() => alert('Data Governance Policies view coming soon')}>View Policies</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
