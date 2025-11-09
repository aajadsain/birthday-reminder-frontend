"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, UserPlus, Users, CalendarDays } from "lucide-react";

const navLinks = [
  { label: "Add User", href: "/", icon: UserPlus },
  { label: "All Users", href: "/users", icon: Users },
  { label: "Upcoming Birthdays", href: "/birthdays", icon: CalendarDays },
];

export default function Sidebar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(true);

  // ✅ Mobile: Auto Collapse
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setOpen(false);
      } else {
        setOpen(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex">
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow"
      >
        <Menu />
      </button>
      {/* Sidebar */}
      <div
        className={`
         fixed top-0 left-0 z-50 h-screen
         bg-gradient-to-b from-indigo-600 to-indigo-800 
         text-white flex flex-col shadow-xl
         transition-all duration-300
         ${open ? "translate-x-0 w-64" : "-translate-x-full w-64"}
         md:static md:translate-x-0 
         ${open ? "md:w-64" : "md:w-20"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-indigo-500">
          {open && (
            <h2 className="text-lg font-bold tracking-wide hidden md:block">
              Birthday App
            </h2>
          )}

          {/* Open / Close Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-indigo-700 transition"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="mt-6 flex flex-col gap-2 px-3">
          {navLinks.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl
                  transition-colors cursor-pointer group
                  ${
                    active
                      ? "bg-white text-indigo-700 font-semibold shadow-sm"
                      : "hover:bg-indigo-700/40"
                  }
                `}
              >
                <Icon
                  size={20}
                  className={`${
                    active
                      ? "text-indigo-700"
                      : "text-indigo-100 group-hover:text-white"
                  }`}
                />

                {open && (
                  <span
                    className={active ? "text-indigo-700" : "text-indigo-100"}
                  >
                    {label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto px-4 py-4 text-xs text-indigo-200 hidden md:block">
          {open && <p>© 2025 Birthday Manager</p>}
        </div>
      </div>

      {/* Page Content Overlay on mobile when sidebar open */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
