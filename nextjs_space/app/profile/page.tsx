
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ProfileClient } from "./profile-client";

export default async function ProfilePage() {
  const session = await getServerSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <ProfileClient />
      </main>
    </div>
  );
}
