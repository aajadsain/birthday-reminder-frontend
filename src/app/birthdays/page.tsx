"use client";

import { useEffect, useState } from "react";
import { UsersService } from "@/src/lib/services/users.service";
import { getUpcomingBirthdays } from "@/src/utils/date";
import { Calendar, Gift } from "lucide-react";

export default function BirthdaysPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await UsersService.getAll();
      setUsers(res.data);

      const filtered = getUpcomingBirthdays(res.data);
      setUpcoming(filtered);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <p className="text-gray-500 text-lg animate-pulse">
          Loading birthdays...
        </p>
      </div>
    );

  return (
    <div className="max-w-3xl w-full">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Gift size={26} className="text-indigo-600" />
        Tomorrow’s Birthdays
      </h1>

      {upcoming.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-2xl shadow-sm">
          <p className="text-lg text-gray-600">No birthdays tomorrow 🎈</p>
        </div>
      ) : (
        <div className="space-y-4">
          {upcoming.map((u) => {
            const initials =
              u.name
                ?.split(" ")
                .map((n: string) => n[0])
                .slice(0, 2)
                .join("") || "?";

            return (
              <div
                key={u._id}
                className="
                flex items-center gap-4 
                bg-white border border-gray-200
                rounded-2xl p-4 
                shadow-sm hover:shadow-md hover:border-indigo-400 
                transition-all duration-200
              "
              >
                {/* Avatar */}
                <div
                  className="
                  w-14 h-14 flex items-center justify-center
                  rounded-full text-white font-bold text-lg
                  bg-gradient-to-tr from-indigo-500 to-indigo-700
                  shadow-sm
                "
                >
                  {initials}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {u.name}
                  </h3>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <Calendar size={16} className="text-indigo-500" />
                    <span>
                      {new Date(u.dob).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Badge */}
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg text-sm font-semibold">
                  🎉 Tomorrow
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
