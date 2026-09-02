import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RefreshCw } from 'lucide-react';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-900">
        <RefreshCw className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-900 text-danger text-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">403 Forbidden</h1>
          <p>You do not have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
