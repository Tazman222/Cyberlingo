
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ClientNavigation } from "@/components/client-navigation";
import { PracticeClient } from "./practice-client";

export default async function PracticePage() {
  const session = await getServerSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen">
      <ClientNavigation />
      <main className="container mx-auto px-4 py-8">
        <PracticeClient />
      </main>
    </div>
  );
}
