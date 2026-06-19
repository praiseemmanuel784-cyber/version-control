import { prisma } from "@/lib/prisma"
import { DeletePostButton } from "@/components/dashboard/delete-post-button"
import Link from "next/link"
import { PiCaretLeft, PiCaretRight } from "react-icons/pi"

const PAGE_SIZE = 20

export default async function DashboardPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageStr } = await searchParams
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1)
  const skip = (page - 1) * PAGE_SIZE

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      skip,
      take: PAGE_SIZE,
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, username: true } },
        _count: { select: { likes: true } },
      },
    }),
    prisma.post.count(),
  ])

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Posts</h1>
        <p className="mt-1 text-sm text-text-muted">
          {total} total posts · Page {page} of {totalPages}
        </p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-subtle text-left">
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Author</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Content</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Likes</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Date</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {posts.map((post) => (
                <tr key={post.id} className="text-sm">
                  <td className="px-5 py-3">
                    <p className="font-medium text-text-primary">{post.author.name}</p>
                    <p className="text-xs text-text-muted">@{post.author.username}</p>
                  </td>
                  <td className="max-w-xs truncate px-5 py-3 text-text-secondary">
                    {post.content}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">{post._count.likes}</td>
                  <td className="px-5 py-3 text-text-muted">
                    {post.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3">
                    <DeletePostButton postId={post.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && (
            <div className="px-5 py-8 text-center text-sm text-text-muted">
              No posts yet
            </div>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {page > 1 ? (
            <Link
              href={`/dashboard/posts?page=${page - 1}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-4 py-2 text-sm text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
            >
              <PiCaretLeft size={16} />
              Previous
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-4 py-2 text-sm text-text-muted opacity-50">
              <PiCaretLeft size={16} />
              Previous
            </span>
          )}
          <span className="text-sm text-text-muted">
            {page} / {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={`/dashboard/posts?page=${page + 1}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-4 py-2 text-sm text-text-secondary transition-all hover:bg-surface-elevated hover:text-text-primary"
            >
              Next
              <PiCaretRight size={16} />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle px-4 py-2 text-sm text-text-muted opacity-50">
              Next
              <PiCaretRight size={16} />
            </span>
          )}
        </div>
      )}
    </div>
  )
}
