import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="flex h-screen">
          {/* Sidebar */}
          <div className="w-64 bg-gray-800 text-white p-4">
            <h1 className="text-2xl font-bold mb-8">Reports Dashboard</h1>
            <nav className="space-y-2">
              <Link href="/" className="block p-3 rounded-lg bg-blue-600">
                📊 Dashboard
              </Link>
              <Link
                href="/rma-reports"
                className="block p-3 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                🔄 RMA Reports
              </Link>
              <Link
                href="/ordering-reports"
                className="block p-3 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                📦 Ordering Reports
              </Link>
              <Link
                href="/audit-reports"
                className="block p-3 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                🔍 Audit Reports
              </Link>
              <Link
                href="/isr-reports"
                className="block p-3 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                👨‍💼 ISR Reports
              </Link>
            </nav>
          </div>

          {/* Main content area */}
          <div className="flex-1 flex flex-col">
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
            <main className="flex-1 overflow-auto">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
