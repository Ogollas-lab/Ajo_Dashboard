import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2, Users, FileText, Activity, Database, AlertTriangle, Building } from 'lucide-react';
import { searchGlobal } from '../services/api';

export default function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);
  
  const searchInputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // Handle Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        handleClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounce search API call
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setError(null);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      setError(null);
      try {
        const data = await searchGlobal(query.trim());
        setResults(data);
      } catch (err) {
        console.error(err);
        setError('Unable to perform search.');
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleClose = () => {
    setIsOpen(false);
    searchInputRef.current?.blur();
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setError(null);
    searchInputRef.current?.focus();
  };

  const handleResultClick = (type, id) => {
    handleClose();
    setQuery('');
    navigate(`/details/${type}/${id}`);
  };

  const getIconForType = (type) => {
    switch (type) {
      case 'cooperative': return <Users size={16} className="text-primary" />;
      case 'organization': return <Building size={16} className="text-blue-400" />;
      case 'customer': return <UserIcon size={16} className="text-emerald-400" />;
      case 'transaction': return <Activity size={16} className="text-purple-400" />;
      case 'alert': return <AlertTriangle size={16} className="text-rose-400" />;
      case 'mdm': return <Database size={16} className="text-orange-400" />;
      default: return <FileText size={16} className="text-slate-400" />;
    }
  };

  // User icon fallback
  const UserIcon = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  );

  // Group results
  const groupedResults = results.reduce((acc, result) => {
    if (!acc[result.type]) acc[result.type] = [];
    acc[result.type].push(result);
    return acc;
  }, {});

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div className="relative z-50 w-full max-w-[200px] sm:max-w-xs lg:max-w-md transition-all duration-200" ref={containerRef}>
      {/* Search Input Box */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className={`h-4 w-4 transition-colors ${isOpen ? 'text-primary' : 'text-slate-400 group-hover:text-slate-300'}`} />
        </div>
        
        <input
          ref={searchInputRef}
          type="text"
          className="block w-full pl-10 pr-14 py-2 border border-slate-600 rounded-md bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm text-sm"
          placeholder="Search cooperatives, organizations, transactions, alerts..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        
        <div className="absolute inset-y-0 right-0 flex items-center pr-2">
          {isSearching ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary mr-1" />
          ) : query ? (
            <button
              onClick={clearSearch}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-600 focus:outline-none transition-colors mr-1"
              title="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <div className="hidden sm:flex items-center pointer-events-none">
              <span className="text-[10px] font-medium text-slate-400 border border-slate-600 bg-slate-800 rounded px-1.5 py-0.5 shadow-sm">Ctrl K</span>
            </div>
          )}
        </div>
      </div>

      {/* Dropdown Panel */}
      {showDropdown && (
        <div className="absolute top-full right-0 sm:left-0 sm:right-auto mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[70vh] w-[90vw] sm:w-[450px] animate-in fade-in slide-in-from-top-2 duration-200">
          
          <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            
            {query.length < 2 && (
              <div className="py-8 px-4 text-center text-sm text-slate-400">
                Type at least 2 characters to search
              </div>
            )}

            {!isSearching && error && (
              <div className="py-10 px-4 text-center text-rose-400 flex flex-col items-center gap-3">
                <AlertTriangle size={28} className="opacity-80" />
                <span className="text-sm font-medium">{error}</span>
                <button onClick={() => setQuery(query)} className="text-xs mt-2 text-slate-300 hover:text-white underline">Try again</button>
              </div>
            )}

            {!isSearching && !error && query.length >= 2 && results.length === 0 && (
              <div className="py-12 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center mb-4">
                  <Search size={24} className="text-slate-400" />
                </div>
                <div className="text-slate-200 font-medium mb-1">No results found</div>
                <div className="text-sm text-slate-400 max-w-xs">
                  We couldn't find anything matching <span className="text-slate-200 font-medium">"{query}"</span>. Try another search term.
                </div>
              </div>
            )}

            {!isSearching && !error && Object.keys(groupedResults).map(type => (
              <div key={type} className="mb-3 last:mb-0">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-900/40 rounded flex items-center gap-2 mb-1.5 border-l-2 border-slate-600">
                  {type.replace(/([A-Z])/g, ' $1').trim()}
                </div>
                <ul className="space-y-0.5">
                  {groupedResults[type].map(result => (
                    <li key={result.id}>
                      <button
                        onClick={() => handleResultClick(result.type, result.id)}
                        className="w-full text-left px-3 py-2.5 hover:bg-slate-700 focus:bg-slate-700 focus:outline-none flex items-start gap-3 rounded-lg transition-colors group cursor-pointer"
                      >
                        <div className="mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity bg-slate-900/50 p-1.5 rounded-md border border-slate-700/50">
                          {getIconForType(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-slate-200 font-medium truncate group-hover:text-white transition-colors">{result.title}</div>
                          <div className="text-xs text-slate-400 mt-0.5 truncate group-hover:text-slate-300">{result.subtitle}</div>
                        </div>
                        
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          {result.status && (
                            <div className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-700 rounded text-slate-300 font-medium shadow-sm">
                              {result.status}
                            </div>
                          )}
                          {result.riskLevel && (
                            <div className={`text-[10px] font-bold px-2 py-0.5 rounded border shadow-sm ${
                              result.riskLevel === 'HIGH' ? 'bg-rose-900/20 text-rose-400 border-rose-800/50' : 
                              result.riskLevel === 'MEDIUM' ? 'bg-amber-900/20 text-amber-400 border-amber-800/50' : 
                              'bg-emerald-900/20 text-emerald-400 border-emerald-800/50'
                            }`}>
                              {result.riskLevel}
                            </div>
                          )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="p-3 bg-slate-900/90 border-t border-slate-700/50 flex justify-between items-center text-[11px] text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <span>Press</span>
              <kbd className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-600 font-mono text-slate-300 shadow-sm">ESC</kbd> 
              <span>to close</span>
            </div>
            <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-2 py-0.5 rounded-full border border-primary/20">
              <Database size={12} />
              <span>Tenant Isolated</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
