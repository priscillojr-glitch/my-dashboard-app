export interface UserDto {
  id: number
  name: string
  email: string
  role: "Admin" | "User"
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}