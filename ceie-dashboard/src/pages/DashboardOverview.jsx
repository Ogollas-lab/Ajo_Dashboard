import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  Activity, ShieldAlert, Database, Users, TrendingUp, AlertTriangle, CheckCircle, RefreshCw, Zap
} from 'lucide-react';

import { pipelineStages } from '../mock/mdm';
import { sectorOverview } from '../mock/sectors';
import { fetchDashboardKPIs, fetchEconomicTrend } from '../services/api';

export default function DashboardOverview() {
  const { alerts, resolveAlert } = useOutletContext();
  const [kpis, setKpis] = useState(null);
  const [economicData, setEconomicData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [kpiData, trendData] = await Promise.all([
          fetchDashboardKPIs(),
          fetchEconomicTrend()
        ]);
        setKpis(kpiData);
        setEconomicData(trendData);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to load dashboard intelligence. Please try again.');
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
    <>
      <div className="grid-container kpi-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Economic Pressure</span>
            <Activity size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{kpis.economicPressure.value}</div>
          <div className="flex justify-between items-center">
            <span className="badge warning">{kpis.economicPressure.status}</span>
            <span className="text-sm text-danger">{kpis.economicPressure.trend}</span>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <span className="card-title">Cooperative Resilience</span>
            <Users size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{kpis.cooperativeResilience.value}</div>
          <div className="kpi-status text-success">
            <TrendingUp size={14} /> {kpis.cooperativeResilience.trend}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Fraud Risk</span>
            <ShieldAlert size={18} className="card-icon" />
          </div>
          <div className="kpi-value text-danger">{kpis.fraudRisk.value}</div>
          <div className="text-sm text-secondary">
            {kpis.fraudRisk.activeAlerts} active alerts
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Golden Records</span>
            <Database size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{kpis.goldenRecords.value}</div>
          <div className="text-sm text-secondary">{kpis.goldenRecords.matchedEntities}</div>
        </div>
      </div>

      <div className="grid-container charts-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Nigeria Economic Pressure Trend</span>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={economicData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                <Legend />
                <Line type="monotone" dataKey="inflation" stroke="#ef4444" strokeWidth={2} name="Inflation Pressure" />
                <Line type="monotone" dataKey="fxVolatility" stroke="#f59e0b" strokeWidth={2} name="FX Volatility" />
                <Line type="monotone" dataKey="savingsStability" stroke="#10b981" strokeWidth={2} name="Savings Stability" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card ai-insight-card">
          <div className="ai-header">
            <Zap size={20} />
            watsonx.ai Insight (Simulated Prototype)
          </div>
          <div className="ai-content">
            <strong>Economic pressure is increasing</strong> across selected cooperative segments, primarily driven by increased FX volatility and declining savings stability.
          </div>
          <div className="flex justify-between items-center mb-4 text-sm">
            <span>Impact: <span className="text-warning font-semibold">Medium</span></span>
            <span>Confidence: <span className="text-success font-semibold">87%</span></span>
          </div>
          <div className="text-sm mb-4 flex-1">
            <span className="text-secondary">Recommended Action:</span><br/>
            Review liquidity exposure and high-risk cooperative segments.
          </div>
          <div className="flex gap-2 mt-auto">
            <button className="btn btn-primary flex-1" onClick={() => alert('Detailed Analysis coming soon')}>View Analysis</button>
            <button className="btn btn-secondary flex-1" onClick={() => alert('Report Generation coming soon')}>Generate Report</button>
          </div>
        </div>
      </div>

      <div className="grid-container charts-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Data Pipeline Health</span>
            <span className="text-sm text-secondary">Records Processed: 4.82M</span>
          </div>
          <div className="pipeline-container">
            {pipelineStages.map((stage, i) => (
              <React.Fragment key={stage.name}>
                <div className="pipeline-node">
                  <div className={`node-circle ${stage.status.toLowerCase()}`}>
                    {stage.status === 'Healthy' && <CheckCircle size={20} />}
                    {stage.status === 'Running' && <RefreshCw size={20} className="animate-spin" />}
                    {stage.status === 'Warning' && <AlertTriangle size={20} />}
                  </div>
                  <span className="text-xs font-medium text-center">{stage.name}</span>
                </div>
                {i < pipelineStages.length - 1 && <div className="pipeline-line" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Alert Center</span>
          </div>
          <div className="flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: '150px' }}>
            {alerts.map(alert => (
              <div key={alert.id} className="flex gap-3 items-start opacity-100 transition-opacity" style={{ opacity: alert.resolved ? 0.5 : 1 }}>
                <div className={`mt-1 ${alert.level === 'High' ? 'text-danger' : alert.level === 'Medium' ? 'text-warning' : 'text-success'}`}>
                  {alert.level === 'High' ? <AlertTriangle size={16} /> : <Activity size={16} />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium">{alert.level} Alert</span>
                    {!alert.resolved && (
                      <button onClick={() => resolveAlert(alert.id)} className="text-xs text-primary hover:underline">Resolve</button>
                    )}
                  </div>
                  <div className="text-xs text-secondary mt-1">{alert.message}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="card">
        <div className="card-header">
          <span className="card-title">Sector Overview</span>
        </div>
        <div className="grid-container sector-grid">
          {sectorOverview.map(sector => (
            <div key={sector.id} className="card sector-card p-4">
              <div className="font-semibold mb-1">{sector.name}</div>
              <div className="text-xs text-secondary mb-3">{sector.subtitle}</div>
              <div className="flex justify-between items-end mt-auto">
                <div>
                  <div className="text-xs text-secondary mb-1">Health</div>
                  <div className="font-bold">{sector.healthScore}%</div>
                </div>
                <span className={`w-3 h-3 rounded-full ${sector.riskLevel === 'High' ? 'bg-danger' : sector.riskLevel === 'Medium' ? 'bg-warning' : 'bg-success'}`}></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
