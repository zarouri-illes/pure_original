import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { TeamManager } from "@/components/admin/TeamManager";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Team" };

export default async function AdminTeamPage() {
  const session = await getAdminSession();
  const members = await prisma.user.findMany({
    where: { role: { in: ["OWNER", "MANAGER", "STAFF"] } },
    orderBy: { createdAt: "asc" },
  });
  return (
    <>
      <AdminPageHeader eyebrow="access control" title="TEAM" description="Admin accounts are created here only. Permissions are enforced on the server for every action." />
      {session?.role !== "OWNER" ? (
        <div className="surface-card p-8 text-center text-sm text-muted">Only the owner can manage team members.</div>
      ) : (
        <TeamManager
          currentUserId={session.userId}
          members={members.map((member) => ({
            id: member.id,
            name: member.name,
            email: member.email,
            role: member.role,
            isActive: member.isActive,
            createdAt: formatDate(member.createdAt),
          }))}
        />
      )}
    </>
  );
}
