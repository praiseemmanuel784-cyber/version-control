import { auth } from "@/lib/auth"
import { getNotifications } from "@/lib/actions/notifications"
import { MarkAllReadButton } from "./mark-all-read"
import { NotificationItem } from "./notification-item"
import { redirect } from "next/navigation"

export default async function NotificationsPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const notifications = await getNotifications()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text-primary">Notifications</h1>
        {notifications.some((n) => !n.read) && <MarkAllReadButton />}
      </div>

      {notifications.length === 0 ? (
        <p className="py-12 text-center text-text-muted">No notifications yet.</p>
      ) : (
        <div className="space-y-1">
          {notifications.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} />
          ))}
        </div>
      )}
    </div>
  )
}
