export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b px-6 py-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Reports Dashboard
        </h2>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">Welcome, Admin</span>
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
