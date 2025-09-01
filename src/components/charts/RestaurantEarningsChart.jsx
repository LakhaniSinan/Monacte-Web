import React, { useState } from "react";
import Chart from "react-apexcharts";

// Restaurant earnings data
const restaurantEarnings = {
  daily: [
    { date: "2025-08-23", orders: 120, revenue: 950, customers: 95 },
    { date: "2025-08-24", orders: 135, revenue: 1100, customers: 105 },
    { date: "2025-08-25", orders: 128, revenue: 1020, customers: 98 },
    { date: "2025-08-26", orders: 142, revenue: 1155, customers: 110 },
    { date: "2025-08-27", orders: 150, revenue: 1220, customers: 118 },
    { date: "2025-08-28", orders: 160, revenue: 1350, customers: 125 },
    { date: "2025-08-29", orders: 175, revenue: 1450, customers: 135 },
  ],

  monthly: [
    { month: "January", revenue: 25000, orders: 3100, customers: 2400 },
    { month: "February", revenue: 27500, orders: 3250, customers: 2550 },
    { month: "March", revenue: 29000, orders: 3420, customers: 2680 },
    { month: "April", revenue: 31000, orders: 3600, customers: 2800 },
    { month: "May", revenue: 34000, orders: 3900, customers: 3000 },
    { month: "June", revenue: 36000, orders: 4050, customers: 3150 },
    { month: "July", revenue: 37500, orders: 4200, customers: 3300 },
    { month: "August", revenue: 39000, orders: 4350, customers: 3400 },
    { month: "September", revenue: 37000, orders: 4100, customers: 3200 },
    { month: "October", revenue: 35500, orders: 3980, customers: 3100 },
    { month: "November", revenue: 36500, orders: 4050, customers: 3180 },
    { month: "December", revenue: 40000, orders: 4500, customers: 3500 },
  ],

  yearly: [
    { year: 2023, revenue: 380000, orders: 46000, customers: 35000 },
    { year: 2024, revenue: 420000, orders: 50000, customers: 38000 },
    { year: 2025, revenue: 450000, orders: 53000, customers: 40000 },
  ],
};

const RestaurantEarningsChart = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [activeMetric, setActiveMetric] = useState("revenue");

  // Data preparation based on active tab
  const getChartData = () => {
    let data = restaurantEarnings[activeTab];
    let categories = [];
    let seriesData = [];

    switch (activeTab) {
      case "daily":
        categories = data.map((item) => {
          const date = new Date(item.date);
          return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
        });
        break;
      case "monthly":
        categories = data.map((item) => item.month.substring(0, 3));
        break;
      case "yearly":
        categories = data.map((item) => item.year.toString());
        break;
    }

    // Multiple series for different metrics
    const series = [
      {
        name: "Revenue",
        data: data.map((item) => item.revenue),
        color: "#FF6B6B",
      },
      {
        name: "Orders",
        data: data.map((item) => item.orders),
        color: "#4ECDC4",
      },
    ];

    // Single metric mode
    if (activeMetric !== "all") {
      const singleSeries = series.find(
        (s) => s.name.toLowerCase() === activeMetric
      );
      return {
        categories,
        series: [singleSeries],
      };
    }

    return {
      categories,
      series,
    };
  };

  const { categories, series } = getChartData();

  // Chart options
  const chartOptions = {
    chart: {
      height: 400,
      type: "area",
      fontFamily: "Inter, sans-serif",
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: false,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: false,
          reset: true,
        },
      },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: "#64748B",
          fontSize: "12px",
          fontWeight: 500,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#64748B",
          fontSize: "12px",
          fontWeight: 500,
        },
        formatter: function (val) {
          if (
            activeMetric === "revenue" ||
            (activeMetric === "all" && val > 10000)
          ) {
            return "$" + (val / 1000).toFixed(0) + "K";
          }
          return val.toLocaleString();
        },
      },
    },
    grid: {
      borderColor: "#E2E8F0",
      strokeDashArray: 4,
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      floating: true,
      offsetY: -10,
      offsetX: -5,
      fontSize: "14px",
      fontWeight: 500,
      markers: {
        width: 8,
        height: 8,
        radius: 12,
      },
    },
    tooltip: {
      theme: "dark",
      style: {
        fontSize: "12px",
        fontFamily: "Inter, sans-serif",
      },
      y: {
        formatter: function (val, { seriesIndex }) {
          const seriesName = series[seriesIndex]?.name?.toLowerCase();
          if (seriesName === "revenue") {
            return "$" + val.toLocaleString();
          }
          return val.toLocaleString();
        },
      },
    },
    colors: series.map((s) => s.color),
  };

  return (
    <div className="restaurant-earnings-chart">
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "24px",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          border: "1px solid #E2E8F0",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <h3
            style={{
              margin: 0,
              color: "#1E293B",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            Restaurant Earnings Analytics
          </h3>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {/* Time Period Tabs */}
            <div
              style={{
                display: "flex",
                backgroundColor: "#F8FAFC",
                borderRadius: "8px",
                padding: "4px",
                border: "1px solid #E2E8F0",
              }}
            >
              {["daily", "monthly", "yearly"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: "8px 16px",
                    border: "none",
                    borderRadius: "6px",
                    backgroundColor:
                      activeTab === tab ? "#BE1E2D" : "transparent",
                    color: activeTab === tab ? "#ffffff" : "#64748B",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textTransform: "capitalize",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Metric Selector */}
            <select
              value={activeMetric}
              onChange={(e) => setActiveMetric(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid #D1D5DB",
                borderRadius: "6px",
                backgroundColor: "#ffffff",
                color: "#374151",
                fontSize: "14px",
                fontWeight: "500",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option value="all">All Metrics</option>
              <option value="revenue">Revenue Only</option>
              <option value="orders">Orders Only</option>
            </select>
          </div>
        </div>

        {/* Chart */}
        <div style={{ marginTop: "16px" }}>
          <Chart
            options={chartOptions}
            series={series}
            type="area"
            height={400}
          />
        </div>

        {/* Stats Summary */}
      </div>
    </div>
  );
};

export default RestaurantEarningsChart;
