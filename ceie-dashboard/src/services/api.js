export const API_URL = 'http://localhost:3000/api';

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error?.message || 'API Error');
  }
  return data.data;
};

const fetchOptions = { credentials: 'include' };

export const fetchDashboardKPIs = async () => {
  const response = await fetch(`${API_URL}/dashboard/kpis`, fetchOptions);
  return handleResponse(response);
};

export const fetchEconomicTrend = async () => {
  const response = await fetch(`${API_URL}/dashboard/economic-trend`, fetchOptions);
  return handleResponse(response);
};

export const fetchCooperatives = async () => {
  const response = await fetch(`${API_URL}/cooperatives`, fetchOptions);
  return handleResponse(response);
};

export const fetchCooperativeSavingsTrend = async () => {
  const response = await fetch(`${API_URL}/cooperatives/analytics/savings-trend`, fetchOptions);
  return handleResponse(response);
};

export const fetchFraudStats = async () => {
  const response = await fetch(`${API_URL}/fraud/stats`, fetchOptions);
  return handleResponse(response);
};

export const fetchAlerts = async () => {
  const response = await fetch(`${API_URL}/alerts`, fetchOptions);
  return handleResponse(response);
};

export const resolveAlert = async (id) => {
  const response = await fetch(`${API_URL}/alerts/${id}/resolve`, {
    ...fetchOptions,
    method: 'POST'
  });
  return handleResponse(response);
};

export const searchGlobal = async (query) => {
  const response = await fetch(`${API_URL}/search?q=${encodeURIComponent(query)}`, fetchOptions);
  return handleResponse(response);
};

export const fetchEntityDetails = async (type, id) => {
  const response = await fetch(`${API_URL}/details/${type}/${id}`, fetchOptions);
  return handleResponse(response);
};

export const fetchRecentFraudAlerts = async () => {
  const response = await fetch(`${API_URL}/fraud/alerts/recent`, fetchOptions);
  return handleResponse(response);
};

export const fetchMdmStats = async () => {
  const response = await fetch(`${API_URL}/mdm/stats`, fetchOptions);
  return handleResponse(response);
};

export const fetchDataQualityMetrics = async () => {
  const response = await fetch(`${API_URL}/mdm/data-quality`, fetchOptions);
  return handleResponse(response);
};

export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    credentials: 'include'
  });
  return handleResponse(response);
};

export const logout = async () => {
  const response = await fetch(`${API_URL}/auth/logout`, { 
    method: 'POST',
    credentials: 'include'
  });
  return handleResponse(response);
};

export const fetchMe = async () => {
  const response = await fetch(`${API_URL}/auth/me`, fetchOptions);
  return handleResponse(response);
};
