"use client";
import { useState, useEffect } from "react";

export default function RMACharts() {
  const [chartData, setChartData] = useState({
    statusDistribution: {
      pending: 23,
      approved: 45,
      "in-progress": 34,
      completed: 42,
      rejected: 12,
    },
    monthlyTrend: [12, 19, 15, 25, 22, 30, 28, 35, 32, 40, 38, 45],
  });

  const statusColors = {
    pending: "#f59e0b",
    approved: "#3b82f6",
    "in-progress": "#f97316",
    completed: "#10b981",
    rejected: "#ef4444",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Status Distribution */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Status Distribution
        </h3>
        <div className="space-y-3">
          {Object.entries(chartData.statusDistribution).map(
            ([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-3"
                    style={{
                      backgroundColor:
                        statusColors[status as keyof typeof statusColors],
                    }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {status.replace("-", " ")}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-gray-900">
                    {count}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({Math.round((count / 156) * 100)}%)
                  </span>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Monthly Trend
        </h3>
        <div className="flex items-end justify-between h-32">
          {chartData.monthlyTrend.map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className="w-6 bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                style={{ height: `${(value / 50) * 100}%` }}
                title={`${value} RMAs`}
              ></div>
              <span className="text-xs text-gray-500 mt-1">
                {
                  ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][
                    index
                  ]
                }
              </span>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">RMA requests by month</p>
        </div>
      </div>
    </div>
  );
}
