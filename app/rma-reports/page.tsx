"use client";
import { useState } from "react";
import RMAMetrics from "./components/RMAMetrics";
import RMATable from "./components/RMATable";
import RMAFilters from "./components/RMAFilters";
import RMACharts from "./components/RMACharts";

export default function RMAReports() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">RMA Management</h1>
          <p className="text-gray-600 mt-2">
            Return Merchandise Authorization System
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + New RMA Request
        </button>
      </div>

      {/* Filters - ONLY ONE INSTANCE */}
      {/* ✅ CORRECT - These are the actual props RMAFilters expects */}
      <RMAFilters
        onStatusChange={setFilterStatus}
        onSearchChange={setSearchQuery}
      />

      {/* Metrics */}
      <RMAMetrics />

      {/* Charts & Analytics */}
      <RMACharts />

      {/* RMA Table */}
      <RMATable statusFilter={filterStatus} searchQuery={searchQuery} />
    </div>
  );
}
