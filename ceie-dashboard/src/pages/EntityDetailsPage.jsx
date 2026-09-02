import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, AlertTriangle } from 'lucide-react';
import { fetchEntityDetails } from '../services/api';

export default function EntityDetailsPage() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);
        const result = await fetchEntityDetails(type, id);
        setData(result);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(`Unable to load details for this ${type}.`);
      } finally {
        setLoading(false);
      }
    };
    
    if (type && id) {
      loadDetails();
    }
  }, [type, id]);

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  if (loading) {
    return <div className="p-8 flex justify-center items-center h-64"><RefreshCw className="animate-spin text-primary" size={32} /></div>;
  }

  if (error || !data) {
    return (
      <div className="p-8 text-danger flex flex-col items-center">
        <AlertTriangle size={48} className="mb-4" />
        <div className="text-lg font-semibold">{error || 'Data not found'}</div>
        <button className="btn btn-secondary mt-6" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  // Filter out internal fields for display
  const displayFields = Object.entries(data).filter(([key]) => 
    !['id', 'organizationId', 'passwordHash', 'createdAt', 'updatedAt'].includes(key)
  );

  return (
    <div className="grid-container max-w-4xl mx-auto">
      <div className="mb-4 flex items-center">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" /> Back
        </button>
      </div>
      
      <div className="card">
        <div className="card-header border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="card-title text-2xl">{capitalize(type)} Details</span>
            <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
              ID: {id}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {displayFields.map(([key, value]) => {
            if (typeof value === 'object' && value !== null) {
              return null; // Skip nested objects for simple view (like customer in transaction)
            }
            return (
              <div key={key} className="border-b border-slate-800/50 pb-3">
                <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <div className="text-slate-200 font-medium break-words">
                  {value === null || value === '' ? (
                    <span className="text-slate-600 italic">Not provided</span>
                  ) : typeof value === 'boolean' ? (
                    value ? 'Yes' : 'No'
                  ) : (
                    String(value)
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
