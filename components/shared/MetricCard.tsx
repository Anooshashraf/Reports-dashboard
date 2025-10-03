interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  color: "blue" | "green" | "orange" | "purple";
}

export default function MetricCard({
  title,
  value,
  change,
  color,
}: MetricCardProps) {
  const isPositive = change.startsWith("+");

  const colorClasses = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-semibold mb-2 text-gray-700">{title}</h3>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <span
          className={`px-2 py-1 rounded text-sm font-medium ${
            isPositive
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}
