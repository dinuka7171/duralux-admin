const sample = {
  emailCards: {
    totalEmail: "50,545",
    emailSent: "25,000",
    emailDelivered: "20,354",
    emailOpened: "12,422",
    emailClicked: "6,248",
    emailBounce: "2,047",
  },

  months: [
    "JAN/22",
    "FEB/22",
    "MAR/22",
    "APR/22",
    "MAY/22",
    "JUN/22",
    "JUL/22",
  ],

  visitors: {
    organic: [20000, 60000, 25000, 80000, 35000, 90000, 50000],
    referral: [15000, 50000, 22000, 70000, 30000, 82000, 44000],
    direct: [18000, 52000, 21000, 75000, 33000, 86000, 47000],
  },

  browsers: [
    { name: "Google Chrome", percent: 90, color: "#10B981" },
    { name: "Mozilla Firefox", percent: 76, color: "#3B82F6" },
    { name: "Apple Safari", percent: 50, color: "#F59E0B" },
    { name: "Edge Browser", percent: 20, color: "#6B7280" },
    { name: "Opera Mini", percent: 15, color: "#EF4444" },
    { name: "Internet Explorer", percent: 12, color: "#06B6D4" },
    { name: "Others Browser", percent: 6, color: "#111827" },
  ],

  smallStats: [
    {
      title: "Bounce Rate (Avg)",
      value: "78.65%",
      change: 22.85,
      color: "#9CA3AF",
      data: [10, 20, 15, 30, 20, 35, 25],
    },
    {
      title: "Page Views (Avg)",
      value: "86.37%",
      change: -34.25,
      color: "#60A5FA",
      data: [20, 30, 25, 40, 35, 45, 40],
    },
    {
      title: "Site Impressions (Avg)",
      value: "67.53%",
      change: -42.72,
      color: "#F59E0B",
      data: [15, 25, 20, 30, 28, 36, 30],
    },
    {
      title: "Conversions Rate (Avg)",
      value: "32.53%",
      change: 35.47,
      color: "#34D399",
      data: [5, 10, 20, 18, 28, 20, 30],
    },
  ],
};

export default sample;
