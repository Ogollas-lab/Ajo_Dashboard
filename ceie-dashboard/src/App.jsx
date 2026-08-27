import React, { useState } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  Bell, Search, User, Menu, RefreshCw, Activity, ShieldAlert, 
  Database, Users, Map, PieChart as PieChartIcon, 
  TrendingUp, AlertTriangle, CheckCircle, Clock, Zap
} from 'lucide-react';

import { dashboardKPIs, economicPressureData } from './mock/dashboard';
import { cooperativesData, cooperativeSavingsTrend } from './mock/cooperatives';
import { fraudStats, fraudTrendData, riskDistribution, recentFraudAlerts } from './mock/fraud';
import { regionalData } from './mock/regional';
import { mdmStats, dataQualityMetrics, pipelineStages } from './mock/mdm';
import { systemAlerts } from './mock/alerts';
import { sectorOverview } from './mock/sectors';

import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [alerts, setAlerts] = useState(systemAlerts);

  const resolveAlert = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const renderOverview = () => (
    <>
      <div className="grid-container kpi-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Economic Pressure</span>
            <Activity size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{dashboardKPIs.economicPressure.value}</div>
          <div className="flex justify-between items-center">
            <span className="badge warning">{dashboardKPIs.economicPressure.status}</span>
            <span className="text-sm text-danger">{dashboardKPIs.economicPressure.trend}</span>
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <span className="card-title">Cooperative Resilience</span>
            <Users size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{dashboardKPIs.cooperativeResilience.value}</div>
          <div className="kpi-status text-success">
            <TrendingUp size={14} /> {dashboardKPIs.cooperativeResilience.trend}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Fraud Risk</span>
            <ShieldAlert size={18} className="card-icon" />
          </div>
          <div className="kpi-value text-danger">{dashboardKPIs.fraudRisk.value}</div>
          <div className="text-sm text-secondary">
            {dashboardKPIs.fraudRisk.activeAlerts} active alerts
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Golden Records</span>
            <Database size={18} className="card-icon" />
          </div>
          <div className="kpi-value">{dashboardKPIs.goldenRecords.value}</div>
          <div className="text-sm text-secondary">{dashboardKPIs.goldenRecords.matchedEntities}</div>
        </div>
      </div>

      <div className="grid-container charts-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Nigeria Economic Pressure Trend</span>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={economicPressureData}>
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
            Prototype AI Insight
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
            <button className="btn btn-primary flex-1">View Analysis</button>
            <button className="btn btn-secondary flex-1">Generate Report</button>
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

  const renderCooperatives = () => (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Cooperative Wealth Intelligence</span>
        </div>
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Total Cooperatives</div>
            <div className="text-2xl font-bold">2,840</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Active Members</div>
            <div className="text-2xl font-bold">1.24M</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Total Savings</div>
            <div className="text-2xl font-bold">₦18.6B</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Loan Portfolio</div>
            <div className="text-2xl font-bold">₦11.2B</div>
          </div>
        </div>

        <div style={{ height: '300px', marginBottom: '2rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cooperativeSavingsTrend}>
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
              {cooperativesData.map(row => (
                <tr key={row.id}>
                  <td className="font-medium">{row.name}</td>
                  <td>{row.state}</td>
                  <td style={{ textAlign: 'right' }}>{row.members.toLocaleString()}</td>
                  <td style={{ textAlign: 'right' }}>{row.savings}</td>
                  <td>
                    <span className={`badge ${row.risk === 'High' ? 'danger' : row.risk === 'Medium' ? 'warning' : 'success'}`}>
                      {row.risk}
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

  const renderFraud = () => (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Fraud & Financial Risk</span>
        </div>
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Active Fraud Alerts</div>
            <div className="text-2xl font-bold text-danger">{fraudStats.activeAlerts}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">High Risk Customers</div>
            <div className="text-2xl font-bold">{fraudStats.highRiskCustomers}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Suspicious Txns</div>
            <div className="text-2xl font-bold">{fraudStats.suspiciousTransactions}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">KYC Quality</div>
            <div className="text-2xl font-bold text-success">{fraudStats.kycQuality}</div>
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
                {recentFraudAlerts.map(row => (
                  <tr key={row.id} className="cursor-pointer">
                    <td className="font-medium">{row.id}</td>
                    <td>{row.entity}</td>
                    <td>{row.type}</td>
                    <td>
                      <span className={`badge ${row.risk === 'Critical' ? 'danger' : row.risk === 'High' ? 'warning' : row.risk === 'Medium' ? 'warning' : 'success'}`}>
                        {row.risk}
                      </span>
                    </td>
                    <td className="text-secondary">{row.time}</td>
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

  const renderMDM = () => (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Identity & MDM Intelligence (IBM Match 360 - Demo Interface)</span>
        </div>
        
        <div className="grid-container kpi-grid mb-6">
          <div>
            <div className="text-secondary text-sm">Golden Records</div>
            <div className="text-2xl font-bold">{mdmStats.goldenRecords}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Matched</div>
            <div className="text-2xl font-bold text-success">{mdmStats.matched}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Potential Matches</div>
            <div className="text-2xl font-bold text-warning">{mdmStats.potentialMatches}</div>
          </div>
          <div>
            <div className="text-secondary text-sm">Duplicate Records</div>
            <div className="text-2xl font-bold text-danger">{mdmStats.duplicateRecords}</div>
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
              <BarChart data={dataQualityMetrics} layout="vertical">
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
              <div className="text-2xl font-bold text-warning">{mdmStats.unresolved}</div>
              <div className="text-xs text-secondary mt-1">Requires manual steward review</div>
              <button className="btn btn-secondary mt-3 w-full">Open Steward Portal</button>
            </div>
            <div className="p-4 border border-slate-700 rounded-lg">
              <div className="font-semibold mb-1 text-sm">Data Governance Sync</div>
              <div className="text-2xl font-bold text-success">Healthy</div>
              <div className="text-xs text-secondary mt-1">Last synced 2 minutes ago</div>
              <button className="btn btn-secondary mt-3 w-full">View Policies</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );

  const renderRegional = () => (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Regional Intelligence (Demo Data)</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Economic Risk</th>
                <th>Fraud Risk</th>
                <th>Financial Inclusion</th>
              </tr>
            </thead>
            <tbody>
              {regionalData.map((row) => (
                <tr key={row.state}>
                  <td className="font-medium">{row.state}</td>
                  <td>
                    <span className={`badge ${row.economicRisk === 'High' ? 'danger' : row.economicRisk === 'Medium' ? 'warning' : 'success'}`}>
                      {row.economicRisk}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${row.fraudRisk === 'High' ? 'danger' : row.fraudRisk === 'Medium' ? 'warning' : 'success'}`}>
                      {row.fraudRisk}
                    </span>
                  </td>
                  <td>{row.financialInclusion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">CEIE Nigeria</div>
        </div>
        <div className="sidebar-nav">
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <Activity size={18} /> Overview
          </div>
          <div className={`nav-item ${activeTab === 'economic' ? 'active' : ''}`} onClick={() => setActiveTab('economic')}>
            <TrendingUp size={18} /> Economic Intel
          </div>
          <div className={`nav-item ${activeTab === 'cooperatives' ? 'active' : ''}`} onClick={() => setActiveTab('cooperatives')}>
            <Users size={18} /> Cooperatives
          </div>
          <div className={`nav-item ${activeTab === 'fraud' ? 'active' : ''}`} onClick={() => setActiveTab('fraud')}>
            <ShieldAlert size={18} /> Fraud & Risk
          </div>
          <div className={`nav-item ${activeTab === 'mdm' ? 'active' : ''}`} onClick={() => setActiveTab('mdm')}>
            <Database size={18} /> IBM Match 360
          </div>
          <div className={`nav-item ${activeTab === 'regional' ? 'active' : ''}`} onClick={() => setActiveTab('regional')}>
            <Map size={18} /> Regional Intel
          </div>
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
              <span className="demo-badge">Demo / Prototype Data</span>
            </div>
            <div className="header-subtitle">Last updated: Just now</div>
          </div>
          <div className="header-actions">
            <button className="icon-button"><Search size={20} /></button>
            <button className="icon-button"><RefreshCw size={20} /></button>
            <button className="icon-button relative">
              <Bell size={20} />
              {alerts.filter(a => !a.resolved).length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-danger rounded-full"></span>
              )}
            </button>
            <button className="icon-button"><User size={20} /></button>
          </div>
        </div>

        {/* Dashboard Area */}
        <div className="dashboard-area">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'economic' && renderOverview()}
          {activeTab === 'cooperatives' && renderCooperatives()}
          {activeTab === 'fraud' && renderFraud()}
          {activeTab === 'mdm' && renderMDM()}
          {activeTab === 'regional' && renderRegional()}
        </div>
      </div>
    </div>
  );
}

export default App;
