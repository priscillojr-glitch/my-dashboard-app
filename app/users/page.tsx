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

  const [query, setQuery] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/users");

      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }

      const data: PaginatedResponse<UserDto> = await res.json();

      if (!data || !Array.isArray(data.data)) {
        throw new Error("Invalid API response");
      }

      setUsers(data.data);
      setTotal(data.total);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    async function fetchCount() {
      const res = await fetch("/api/users");
      const data = await res.json();
      console.log("User count:", data.total);
      setCount(data.total);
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
        <p className="text-red-500 font-semibold mb-4">{error}</p>

        <button
          onClick={fetchUsers}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100 dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        User Dashboard
      </h1>
      <p className="text-gray-500 mb-4">Manage your users</p>
      <button
        onClick={fetchUsers}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Refresh Users
      </button>
      {/* Total */}
      <p className="text-gray-600 mb-4">
        Showing{" "}
        {
          users.filter((u) =>
            u.name.toLowerCase().includes(query.toLowerCase()),
          ).length
        }{" "}
        of {total} users
      </p>
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users
          .filter((user) =>
            user.name.toLowerCase().includes(query.toLowerCase()),
          )
          .map((user) => (
            <UserCard key={user.id} user={user} showId={true} />
          ))}
      </div>
    </div>
  );
}
