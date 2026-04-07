import { UserDto } from "@/types/user"

interface Props {
  user: UserDto;
  showId: boolean;
}

export default function UserCard({ user }: Props) {
  return (
    <div className="p-5 rounded-2xl shadow-md bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
      
      <div className="flex items-center gap-4">
        
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
          {user.name.charAt(0)}
        </div>

        {/* User Info */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {user.name}
          </h2>
          <p className="text-gray-500 text-sm">{user.email}</p>
          <p className="text-xs text-gray-400">{user.role}</p>
        </div>

      </div>
    </div>
  )
}
