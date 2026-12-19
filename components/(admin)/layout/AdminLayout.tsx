"use client";

import AdminSidebarLinks from "@/components/(admin)/sidebar/AdminSidebarLinks";
import { useState } from "react";

const AdminLayout = ({
  children,
  firstName,
}: {
  children: React.ReactNode;
  firstName?: string;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  return (
    <div className="mx-auto min-h-screen w-full max-w-[1800px] bg-bg overflow-x-hidden md:overflow-x-scroll">
      <div className="flex items-start">
        <div
          className={`${isMenuOpen ? "block" : "hidden"} w-full md:block md:w-64`}
        >
          <AdminSidebarLinks
            firstName={firstName}
            onNavigate={() => {
              if (window.innerWidth < 768) {
                setIsMenuOpen(false);
              }
            }}
          />
        </div>

        {!isMenuOpen && (
          <button
            className="fixed right-4 top-4 z-50 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-primary-hover md:hidden"
            onClick={() => setIsMenuOpen(true)}
          >
            MENU
          </button>
        )}

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
