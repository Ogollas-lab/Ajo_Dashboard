import React from 'react';
import { regionalData } from '../mock/regional';

export default function RegionalIntelPage() {
  return (
    <div className="grid-container">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Regional Intelligence</span>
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
}
