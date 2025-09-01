// MonthlyEarningsChart.jsx
import React from "react";
import { CChart } from "@coreui/react-chartjs";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MonthlyEarningsChart = ({ earnings }) => {
  const defaultEarnings = [
    { month: "Jan", amount: 1200 },
    { month: "Feb", amount: 1850 },
    { month: "Mar", amount: 1600 },
    { month: "Apr", amount: 2100 },
    { month: "May", amount: 1950 },
    { month: "Jun", amount: 2300 },
    { month: "Jul", amount: 2500 },
    { month: "Aug", amount: 2400 },
    { month: "Sep", amount: 2700 },
    { month: "Oct", amount: 2600 },
    { month: "Nov", amount: 3000 },
    { month: "Dec", amount: 3200 },
  ];

  const rows = earnings && earnings.length ? earnings : defaultEarnings;
  const labels = MONTHS;
  const dataPoints = labels.map(
    (m) => rows.find((r) => r.month === m)?.amount ?? 0
  );

  return (
    <div style={{ width: "100%", height: "500px" }}>
      <CChart
        type="line"
        style={{ height: "100%" }}
        data={{
          labels,
          datasets: [
            {
              label: "Monthly Earnings",
              data: dataPoints,
              fill: true,
              tension: 0.4,
              pointRadius: 6,
              pointHoverRadius: 10,
              borderWidth: 3,
              borderColor: "#e74c3c", // Beautiful red color
              backgroundColor: "rgba(231, 76, 60, 0.1)", // Light red background
              pointBackgroundColor: "#e74c3c",
              pointBorderColor: "#ffffff",
              pointBorderWidth: 3,
              pointHoverBackgroundColor: "#c0392b",
              pointHoverBorderColor: "#ffffff",
              pointHoverBorderWidth: 3,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: "top",
              labels: {
                color: "#2c3e50", // Dark color for better contrast on white bg
                font: { size: 16, weight: "600" },
                padding: 20,
                usePointStyle: true,
                pointStyle: "circle",
              },
            },
            tooltip: {
              backgroundColor: "rgba(44, 62, 80, 0.95)",
              titleColor: "#ffffff",
              bodyColor: "#ffffff",
              borderColor: "#e74c3c",
              borderWidth: 2,
              cornerRadius: 8,
              displayColors: true,
              callbacks: {
                label: (ctx) => `Earning: ${formatCurrency(ctx.parsed.y)}`,
              },
            },
          },
          scales: {
            x: {
              ticks: {
                color: "#34495e", // Dark gray for good readability
                font: { size: 13, weight: "500" },
                padding: 10,
              },
              grid: { 
                color: "rgba(52, 73, 94, 0.1)",
                lineWidth: 1,
              },
              border: {
                color: "rgba(52, 73, 94, 0.2)",
              },
            },
            y: {
              beginAtZero: true,
              ticks: {
                color: "#34495e", // Dark gray for good readability
                font: { size: 13, weight: "500" },
                padding: 15,
                callback: (val) => formatCurrency(val),
              },
              grid: { 
                color: "rgba(52, 73, 94, 0.1)",
                lineWidth: 1,
              },
              border: {
                color: "rgba(52, 73, 94, 0.2)",
              },
            },
          },
          elements: {
            line: {
              borderJoinStyle: "round",
              borderCapStyle: "round",
            },
          },
          interaction: {
            intersect: false,
            mode: "index",
          },
        }}
      />
    </div>
  );
};

function formatCurrency(v) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(v);
  } catch {
    return `${v}`;
  }
}

export default MonthlyEarningsChart;
