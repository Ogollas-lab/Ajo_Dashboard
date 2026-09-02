export const mdmStats = {
  goldenRecords: "1.24M",
  matched: "96.2%",
  potentialMatches: "18,420",
  duplicateRecords: "7,821",
  unresolved: "4,632"
};

export const dataQualityMetrics = [
  { metric: "Completeness", score: 98 },
  { metric: "Accuracy", score: 95 },
  { metric: "Uniqueness", score: 89 },
  { metric: "Validity", score: 94 },
  { metric: "Consistency", score: 92 },
];

export const pipelineStages = [
  { name: "Data Sources", status: "Healthy", time: "2m ago" },
  { name: "DataStage (Simulated)", status: "Healthy", time: "2m ago" },
  { name: "Match 360 (Simulated)", status: "Running", time: "Just now" },
  { name: "Governance", status: "Warning", time: "15m ago" },
  { name: "watsonx.ai (Simulated)", status: "Healthy", time: "5m ago" },
  { name: "CEIE Dashboard", status: "Healthy", time: "1m ago" },
];
