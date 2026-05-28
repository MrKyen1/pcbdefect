import { useUserInfoStore } from "@/store/user-store";
import { LogOut } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

export default function SignOut() {
  const signOut = useUserInfoStore((state) => state.signOut);
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          className="cursor-pointer rounded-md p-2 transition hover:bg-accent"
          onClick={signOut}
        >
          <LogOut size={20} />
        </TooltipTrigger>
        <TooltipContent>
          <p>Sign out</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
