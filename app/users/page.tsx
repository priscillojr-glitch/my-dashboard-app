"use client";

import { useEffect, useState } from "react";
import UserCard from "@/components/UserCard";
import { UserDto, PaginatedResponse } from "@/types/user";

export default function UsersPage() {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/users", {
          headers: {
            Authorization: "Bearer fake-token",
          },
        });
        if (res.status === 401) {
          setError("Unauthorized access");
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: PaginatedResponse<UserDto> = await res.json();
        console.log("Fetched users:", data);

        // Runtime safety check
        if (!data || !Array.isArray(data.data)) {
          throw new Error("Invalid API response");
        }

        setUsers(data.data);
        setTotal(data.total);
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    async function fetchCount() {
      const res = await fetch("/api/users/count");
      const data = await res.json();
      console.log("User count:", data.count);
      setCount(data.count);
    }

    fetchCount();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-gray-500 animate-pulse">Loading users...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="p-6">
        <p className="text-red-500 font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100 dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        User Dashboard
      </h1>
      <p className="text-gray-500 mb-4">Manage your users</p>
      <p>Total refresh clicks: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-2 py-1 bg-blue-500 text-white rounded"
      >
        Increase
      </button>
      {/* Total */}
      <p className="text-gray-600 mb-4">
        Total users: {total}
      </p>
      <input
        type="text"
        placeholder="Search users..."
        className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} showId={true} />
        ))}
      </div>
    </div>
  );
}
