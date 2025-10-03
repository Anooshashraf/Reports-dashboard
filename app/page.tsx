export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Dashboard Overview
      </h1>
      <p className="text-gray-600">Welcome to your dashboard</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">Total Reports</h3>
          <p className="text-2xl font-bold">1,248</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">Pending Actions</h3>
          <p className="text-2xl font-bold">24</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">Completed</h3>
          <p className="text-2xl font-bold">892</p>
        </div>
      </div>
    </div>
  );
}
