export const fraudStats = {
  activeAlerts: 126,
  highRiskCustomers: 842,
  suspiciousTransactions: 1284,
  kycQuality: "93.8%"
};

export const fraudTrendData = [
  { day: "Mon", alerts: 12 },
  { day: "Tue", alerts: 19 },
  { day: "Wed", alerts: 15 },
  { day: "Thu", alerts: 25 },
  { day: "Fri", alerts: 22 },
  { day: "Sat", alerts: 30 },
  { day: "Sun", alerts: 18 },
];

export const riskDistribution = [
  { name: "Low", value: 65, color: "#22c55e" },
  { name: "Medium", value: 20, color: "#eab308" },
  { name: "High", value: 10, color: "#f97316" },
  { name: "Critical", value: 5, color: "#ef4444" },
];

export const recentFraudAlerts = [
  { id: "ALT-001", entity: "Aje Traders Co-op", type: "Multiple Logins", risk: "High", time: "10 mins ago", status: "Open" },
  { id: "ALT-002", entity: "Customer ID 84920", type: "Velocity Check", risk: "Critical", time: "25 mins ago", status: "Investigating" },
  { id: "ALT-003", entity: "Oyo Market Women", type: "KYC Mismatch", risk: "Medium", time: "1 hr ago", status: "Open" },
  { id: "ALT-004", entity: "Customer ID 11042", type: "Location Anomaly", risk: "Low", time: "2 hrs ago", status: "Resolved" },
  { id: "ALT-005", entity: "Kano Farmers Union", type: "Large Transfer", risk: "Medium", time: "3 hrs ago", status: "Open" },
];
