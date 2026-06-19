import Link from "next/link"
import {
  PiHeart,
  PiHeartFill,
  PiSparkleDuotone,
  PiUserPlus,
  PiArrowArcLeft,
} from "react-icons/pi"

type NotificationData = {
  id: string
  type: string
  read: boolean
  createdAt: Date
  actor: { id: string; name: string; username: string; image: string | null }
  post: { id: string; content: string | null } | null
}

function getRelativeTime(date: Date) {
  const diff = Date.now() - date.getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString()
}

const typeMeta: Record<string, { icon: React.ReactNode; label: string }> = {
  like: {
    icon: <PiHeartFill size={18} className="text-red-500" />,
    label: "liked your post",
  },
  follow: {
    icon: <PiUserPlus size={18} className="text-primary" />,
    label: "followed you",
  },
  repost: {
    icon: <PiArrowArcLeft size={18} className="text-green-500" />,
    label: "reposted your post",
  },
}

export function NotificationItem({
  notification,
}: {
  notification: NotificationData
}) {
  const meta = typeMeta[notification.type] ?? {
    icon: <PiSparkleDuotone size={18} className="text-primary" />,
    label: notification.type,
  }

  return (
    <Link
      href={notification.post ? `/thread/${notification.post.id}` : `/profile/${notification.actor.id}`}
      className={`flex items-start gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-surface-elevated ${
        !notification.read ? "border-l-2 border-primary bg-surface-elevated/50" : ""
      }`}
    >
      <div className="mt-1 shrink-0">{meta.icon}</div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1.5">
          <span className="truncate text-sm font-medium text-text-primary">
            {notification.actor.name}
          </span>
          <span className="shrink-0 text-sm text-text-muted">{meta.label}</span>
        </div>
        {notification.post && (
          <p className="mt-0.5 line-clamp-1 text-sm text-text-muted">
            {notification.post.content || "No content"}
          </p>
        )}
      </div>
      <span className="shrink-0 text-xs text-text-muted">
        {getRelativeTime(notification.createdAt)}
      </span>
    </Link>
  )
}
