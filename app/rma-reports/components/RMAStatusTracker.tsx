"use client";
import { useState } from "react";

interface RMAStatusTrackerProps {
  rmaId: string;
  currentStatus: string;
  onStatusUpdate: (rmaId: string, newStatus: string) => void;
}

interface StatusUpdate {
  id: string;
  status: string;
  timestamp: string;
  notes?: string;
  updatedBy: string;
}

export default function RMAStatusTracker({
  rmaId,
  currentStatus,
  onStatusUpdate,
}: RMAStatusTrackerProps) {
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [newStatus, setNewStatus] = useState(currentStatus);
  const [notes, setNotes] = useState("");

  const statusHistory: StatusUpdate[] = [
    {
      id: "1",
      status: "pending",
      timestamp: "2024-01-15 10:30:00",
      notes: "RMA request submitted by customer",
      updatedBy: "System",
    },
    {
      id: "2",
      status: "approved",
      timestamp: "2024-01-15 14:20:00",
      notes: "Request approved by quality team",
      updatedBy: "John Doe",
    },
    {
      id: "3",
      status: "in-progress",
      timestamp: "2024-01-16 09:15:00",
      notes: "Device received at service center",
      updatedBy: "Service Center",
    },
  ];

  const statusOptions = [
    {
      value: "pending",
      label: "Pending",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      value: "approved",
      label: "Approved",
      color: "bg-blue-100 text-blue-800",
    },
    {
      value: "in-progress",
      label: "In Progress",
      color: "bg-orange-100 text-orange-800",
    },
    {
      value: "completed",
      label: "Completed",
      color: "bg-green-100 text-green-800",
    },
    { value: "rejected", label: "Rejected", color: "bg-red-100 text-red-800" },
  ];

  const handleStatusUpdate = () => {
    if (newStatus !== currentStatus) {
      onStatusUpdate(rmaId, newStatus);
      setShowUpdateForm(false);
      setNotes("");
    }
  };

  const getStatusLabel = (status: string) => {
    return statusOptions.find((opt) => opt.value === status)?.label || status;
  };

  const getStatusColor = (status: string) => {
    return (
      statusOptions.find((opt) => opt.value === status)?.color ||
      "bg-gray-100 text-gray-800"
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Status Tracker</h3>
        <button
          onClick={() => setShowUpdateForm(!showUpdateForm)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          Update Status
        </button>
      </div>

      {/* Current Status */}
      <div className="mb-6">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-sm font-medium text-gray-600">
              Current Status:
            </span>
            <span
              className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                currentStatus
              )}`}
            >
              {getStatusLabel(currentStatus)}
            </span>
          </div>
          <span className="text-sm text-gray-500">RMA ID: {rmaId}</span>
        </div>
      </div>

      {/* Status Update Form */}
      {showUpdateForm && (
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="font-medium text-gray-800 mb-3">Update Status</h4>
          <div className="space-y-3">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this status update..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowUpdateForm(false)}
                className="px-3 py-1 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleStatusUpdate}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Status History */}
      <div>
        <h4 className="font-medium text-gray-800 mb-4">Status History</h4>
        <div className="space-y-3">
          {statusHistory.map((update, index) => (
            <div
              key={update.id}
              className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg"
            >
              <div
                className={`w-2 h-2 mt-2 rounded-full ${
                  update.status === "completed"
                    ? "bg-green-500"
                    : update.status === "rejected"
                    ? "bg-red-500"
                    : update.status === "in-progress"
                    ? "bg-orange-500"
                    : update.status === "approved"
                    ? "bg-blue-500"
                    : "bg-yellow-500"
                }`}
              ></div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(
                      update.status
                    )}`}
                  >
                    {getStatusLabel(update.status)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {update.timestamp}
                  </span>
                </div>
                {update.notes && (
                  <p className="text-sm text-gray-600 mt-1">{update.notes}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Updated by: {update.updatedBy}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
