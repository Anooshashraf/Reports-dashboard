// "use client";
// import { useState, useEffect } from "react";

// interface RMAMetricsData {
//   total: number;
//   pending: number;
//   approved: number;
//   inProgress: number;
//   completed: number;
//   rejected: number;
// }

// export default function RMAMetrics() {
//   const [metrics, setMetrics] = useState<RMAMetricsData>({
//     total: 0,
//     pending: 0,
//     approved: 0,
//     inProgress: 0,
//     completed: 0,
//     rejected: 0,
//   });

//   useEffect(() => {
//     // Simulate API call
//     setMetrics({
//       total: 156,
//       pending: 23,
//       approved: 45,
//       inProgress: 34,
//       completed: 42,
//       rejected: 12,
//     });
//   }, []);

//   const metricCards = [
//     {
//       title: "Total RMAs",
//       value: metrics.total,
//       color: "bg-blue-500",
//       icon: "📋",
//     },
//     {
//       title: "Pending",
//       value: metrics.pending,
//       color: "bg-yellow-500",
//       icon: "⏳",
//     },
//     {
//       title: "In Progress",
//       value: metrics.inProgress,
//       color: "bg-orange-500",
//       icon: "🔧",
//     },
//     {
//       title: "Completed",
//       value: metrics.completed,
//       color: "bg-green-500",
//       icon: "✅",
//     },
//     {
//       title: "Approved",
//       value: metrics.approved,
//       color: "bg-purple-500",
//       icon: "👍",
//     },
//     {
//       title: "Rejected",
//       value: metrics.rejected,
//       color: "bg-red-500",
//       icon: "❌",
//     },
//   ];

//   return (
//     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//       {metricCards.map((card, index) => (
//         <div key={index} className="bg-white rounded-lg shadow-sm border p-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-600">{card.title}</p>
//               <p className="text-2xl font-bold text-gray-900 mt-1">
//                 {card.value}
//               </p>
//             </div>
//             <div
//               className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl`}
//             >
//               {card.icon}
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

"use client";
import { useState, useEffect } from "react";

interface RMAMetricsData {
  total: number;
  pending: number;
  approved: number;
  inProgress: number;
  completed: number;
  rejected: number;
}

export default function RMAMetrics() {
  const [metrics, setMetrics] = useState<RMAMetricsData | null>(null);

  useEffect(() => {
    // Simulate API call - only runs on client side
    setMetrics({
      total: 156,
      pending: 23,
      approved: 45,
      inProgress: 34,
      completed: 42,
      rejected: 12,
    });
  }, []);

  const metricCards = [
    {
      title: "Total RMAs",
      value: metrics?.total || 0,
      color: "bg-blue-500",
      icon: "📋",
    },
    {
      title: "Pending",
      value: metrics?.pending || 0,
      color: "bg-yellow-500",
      icon: "⏳",
    },
    {
      title: "In Progress",
      value: metrics?.inProgress || 0,
      color: "bg-orange-500",
      icon: "🔧",
    },
    {
      title: "Completed",
      value: metrics?.completed || 0,
      color: "bg-green-500",
      icon: "✅",
    },
    {
      title: "Approved",
      value: metrics?.approved || 0,
      color: "bg-purple-500",
      icon: "👍",
    },
    {
      title: "Rejected",
      value: metrics?.rejected || 0,
      color: "bg-red-500",
      icon: "❌",
    },
  ];

  // Show loading state during initial render to avoid hydration mismatch
  if (!metrics) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border p-4 animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
                <div className="h-6 bg-gray-200 rounded w-12"></div>
              </div>
              <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metricCards.map((card, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {card.value}
              </p>
            </div>
            <div
              className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
