
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { LessonClient } from "./lesson-client";

export default async function LessonPage({
  params,
}: {
  params: { domainSlug: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  return <LessonClient domainSlug={params.domainSlug} />;
}
