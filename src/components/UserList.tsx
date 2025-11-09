"use client";

import { useEffect, useState } from "react";
import { UsersService } from "../lib/services/users.service";
import { User } from "../types/user";
import { Mail, Calendar } from "lucide-react";

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await UsersService.getAll();
      setUsers(res.data);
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
          Loading users...
        </p>
      </div>
    );

  if (!users.length)
    return (
      <p className="text-gray-500 text-center mt-6 text-lg">
        No users found.
      </p>
    );

  return (
    <div className="space-y-4 max-w-3xl w-full">
      {users.map((u) => {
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
            shadow-sm
            hover:shadow-lg hover:border-indigo-400 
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
              <h3 className="text-lg font-semibold text-gray-800">
                {u.name}
              </h3>

              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <Mail size={15} className="text-indigo-500" />
                <span>{u.email}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                <Calendar size={15} className="text-orange-500" />
                <span>
                  {new Date(u.dob).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
