/*
import { NextResponse } from "next/server"

export async function GET() {
  const users = [
    { id: 1, name: "Priscillo De La Cruz Jr", email: "pvdcjr@gmail.com", role: "Admin" },
    { id: 2, name: "JR Dela Cruz", email: "pvdcjr@yahoo.com", role: "Designer" },
  ]
  return NextResponse.json(users)
}
*/
/*
import { NextResponse } from "next/server"

export async function GET() {
  // Simulate delay (like real backend)
  await new Promise((res) => setTimeout(res, 1000))

  // Simulate auth check
  const isAuthorized = true

  if (!isAuthorized) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  // Simulated backend response
  const users = [
    { id: 1, name: "John Doe", email: "john@email.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@email.com", role: "User" },
  ]

  return NextResponse.json(users)
}

*/
import { NextResponse } from "next/server";
import { UserDto, PaginatedResponse } from "@/types/user";

export async function GET() {
  await new Promise((res) => setTimeout(res, 500));

  // Simulate auth check
  const isAuthorized = true;

  if (!isAuthorized) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const shouldFail = false;

  if (shouldFail) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
  const users: UserDto[] = [
    { id: 1, name: "John Doe", email: "john@email.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@email.com", role: "User" },
    { id: 3, name: "Mike Ross", email: "mike@email.com", role: "User" },
  ];

  const response: PaginatedResponse<UserDto> = {
    data: users,
    total: users.length,
    page: 1,
    pageSize: 10,
  };

  return NextResponse.json(response);
}
