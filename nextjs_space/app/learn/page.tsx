
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { LearnClient } from "./learn-client";

export default async function LearnPage() {
  const session = await getServerSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <LearnClient />
      </main>
    </div>
  );
}
