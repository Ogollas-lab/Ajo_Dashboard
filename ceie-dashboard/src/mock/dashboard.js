export const dashboardKPIs = {
  economicPressure: {
    value: "72.4",
    status: "Elevated",
    trend: "+5.8%",
    isPositive: false
  },
  cooperativeResilience: {
    value: "78.2%",
    trend: "+3.4%",
    isPositive: true
  },
  fraudRisk: {
    value: "High",
    activeAlerts: 126,
    isPositive: false
  },
  dataQuality: {
    value: "94.7%",
    trend: "+2.1%",
    isPositive: true
  },
  goldenRecords: {
    value: "1.24M",
    matchedEntities: "Matched Entities"
  },
  financialInclusion: {
    value: "68.5%",
    trend: "+8.6%",
    isPositive: true
  }
};

export const economicPressureData = [
  { month: "Jan", inflation: 65, fxVolatility: 40, savingsStability: 85 },
  { month: "Feb", inflation: 66, fxVolatility: 45, savingsStability: 82 },
  { month: "Mar", inflation: 68, fxVolatility: 50, savingsStability: 80 },
  { month: "Apr", inflation: 70, fxVolatility: 60, savingsStability: 75 },
  { month: "May", inflation: 72, fxVolatility: 65, savingsStability: 70 },
  { month: "Jun", inflation: 75, fxVolatility: 70, savingsStability: 68 },
  { month: "Jul", inflation: 74, fxVolatility: 68, savingsStability: 69 },
  { month: "Aug", inflation: 72.4, fxVolatility: 65, savingsStability: 72 },
];
