
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ClientNavigation } from "@/components/client-navigation";
import { ProfileClient } from "./profile-client";

export default async function ProfilePage() {
  const session = await getServerSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen">
      <ClientNavigation />
      <main className="container mx-auto px-4 py-8">
        <ProfileClient />
      </main>
    </div>
  );
}
