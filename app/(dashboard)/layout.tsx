import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <aside className="w-64 bg-white shadow-md min-h-screen p-4">
        Sidebar
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
