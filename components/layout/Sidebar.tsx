"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard Overview", href: "/", icon: "📊" },
    { name: "RMA Reports", href: "/rma-reports", icon: "🔄" },
    { name: "Ordering Reports", href: "/ordering-reports", icon: "📦" },
    { name: "Audit Reports", href: "/audit-reports", icon: "🔍" },
    { name: "ISR Reports", href: "/isr-reports", icon: "👨‍💼" },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-4">
      <h1 className="text-2xl font-bold mb-8">Reports Dashboard</h1>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
              pathname === item.href
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-700"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
