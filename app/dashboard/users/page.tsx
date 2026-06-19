import { prisma } from "@/lib/prisma"
import { BanButton } from "@/components/dashboard/ban-button"

export default async function DashboardUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      role: true,
      banned: true,
      createdAt: true,
      _count: { select: { posts: true, likes: true } },
    },
  })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Users</h1>
        <p className="mt-1 text-sm text-text-muted">
          {users.length} total users
        </p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-subtle text-left">
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">User</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Role</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Posts</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Likes</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Joined</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Status</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {users.map((user) => (
                <tr key={user.id} className="text-sm">
                  <td className="px-5 py-3">
                    <div>
                      <p className="font-medium text-text-primary">{user.name}</p>
                      <p className="text-xs text-text-muted">@{user.username}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text-secondary capitalize">{user.role}</td>
                  <td className="px-5 py-3 text-text-secondary">{user._count.posts}</td>
                  <td className="px-5 py-3 text-text-secondary">{user._count.likes}</td>
                  <td className="px-5 py-3 text-text-muted">
                    {user.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        user.banned
                          ? "bg-error/10 text-error"
                          : "bg-success/10 text-success"
                      }`}
                    >
                      {user.banned ? "Banned" : "Active"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {user.role !== "admin" && (
                      <BanButton
                        userId={user.id}
                        banned={user.banned}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
