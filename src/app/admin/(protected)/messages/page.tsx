import { prisma } from "@/lib/db";
import { AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";
import { formatDateTime } from "@/lib/utils";
import { markMessageAction, deleteMessageAction } from "@/app/actions/admin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Messages" };

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <AdminPageHeader eyebrow="inbox" title="MESSAGES" description={`${messages.length} contact enquiries. Details are only visible to authorised staff.`} />
      <div className="space-y-3">
        {messages.map((message) => (
          <div key={message.id} className="surface-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-bold text-chalk">{message.name}</p>
                  <StatusBadge value={message.status} />
                  <span className="text-[11px] text-muted">{formatDateTime(message.createdAt)}</span>
                </div>
                <p className="mt-1 text-xs text-muted">{message.email}{message.subject ? ` · ${message.subject}` : ""}</p>
              </div>
              <div className="flex gap-2">
                {message.status !== "READ" && (
                  <form action={markMessageAction.bind(null, message.id, "READ")}><button className="btn-outline btn-sm">MARK READ</button></form>
                )}
                <form action={deleteMessageAction.bind(null, message.id)}><button className="btn-outline btn-sm border-danger/50 text-danger">DELETE</button></form>
              </div>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-muted">{message.message}</p>
          </div>
        ))}
        {messages.length === 0 && <div className="surface-card p-10 text-center text-sm text-muted">No messages yet.</div>}
      </div>
    </>
  );
}
