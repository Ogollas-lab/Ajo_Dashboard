import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardOverview from './pages/DashboardOverview';
import CooperativesPage from './pages/CooperativesPage';
import FraudRiskPage from './pages/FraudRiskPage';
import MdmIntelligencePage from './pages/MdmIntelligencePage';
import RegionalIntelPage from './pages/RegionalIntelPage';
import LoginPage from './pages/LoginPage';
import EntityDetailsPage from './pages/EntityDetailsPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protect all dashboard routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="economic" element={<DashboardOverview />} />
              
              {/* Some pages might require specific roles in the future */}
              <Route path="cooperatives" element={<CooperativesPage />} />
              <Route path="fraud" element={<FraudRiskPage />} />
              <Route path="mdm" element={<MdmIntelligencePage />} />
              <Route path="regional" element={<RegionalIntelPage />} />
              
              {/* Dynamic Entity Detail Route */}
              <Route path="details/:type/:id" element={<EntityDetailsPage />} />
            </Route>
          </Route>
          
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
