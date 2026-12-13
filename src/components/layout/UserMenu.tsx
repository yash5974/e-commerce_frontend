import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback } from "@/ui/avatar";

import { useLogout } from "@/features/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { useCurrentUser } from "@/features/profile";
import { useEffect } from "react";

export default function UserMenu() {
  const { logout, isLoading } = useLogout();
  const { user, fetchCurrentUser } = useCurrentUser();

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar className="cursor-pointer">
          <AvatarFallback>{user?.name.charAt(0) ?? "U"}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem
          disabled={isLoading}
          onClick={handleLogout}
          className="text-destructive"
        >
          <LogOut className="mr-2 size-4" />
          {isLoading ? "Logging out..." : "Logout"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
