
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { DashboardClient } from "./dashboard-client";
import { ClientNavigation } from "@/components/client-navigation";

export default async function DashboardPage() {
  const session = await getServerSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen">
      <ClientNavigation />
      <main className="container mx-auto px-4 py-8">
        <DashboardClient />
      </main>
    </div>
  );
}
