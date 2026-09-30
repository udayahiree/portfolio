import { ReactNode } from "react";
import { ProfileHeader } from "@/components/profile/profile-header";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col w-full h-full min-h-screen relative pb-16 md:pb-0">
      <ProfileHeader />
      <div className="flex-1 w-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
