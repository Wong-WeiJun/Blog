import { useState } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { postsReadPosts } from "@/client/sdk.gen";
import type { PostResponse } from "@/client/types.gen";
import { PostCard, SkeletonCard } from "./PostGrid";

const PAGE_SIZE = 20;

export function TagArchivePage() {
  const { tag } = useParams<{ tag: string }>();
  const [page, setPage] = useState(1);

  const { data, isFetching, isError } = useQuery({
    queryKey: ["posts", "tag", tag, page],
    queryFn: () =>
      postsReadPosts({ query: { tag: tag ?? "", limit: PAGE_SIZE, page } }),
    enabled: !!tag,
  });

  const posts: PostResponse[] = (data?.data?.posts ?? []) as PostResponse[];
  const total: number = (data?.data?.total ?? 0) as number;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const tagColor = posts[0]?.tags?.[0]?.color ?? "#a5b4fc";

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
      {/* Back link */}
      <Link
        to="/blog"
        style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500,
          color: "rgba(255,255,255,0.5)", textDecoration: "none",
          transition: "color 0.15s", marginBottom: "32px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
      >
        <ArrowLeft size={15} />
        Back to Blog
      </Link>

      {/* Header */}
      <div
        style={{
          display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px",
          marginBottom: "40px", paddingBottom: "32px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", fontWeight: 700,
            color: "rgba(255,255,255,0.35)", textTransform: "uppercase",
            letterSpacing: "0.1em", margin: "0 0 10px",
          }}>
            Posts tagged in
          </p>
          <h1 style={{
            fontFamily: "'Fraunces', serif", fontWeight: 700,
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#fff",
            letterSpacing: "-0.02em", lineHeight: 1.2, margin: 0,
          }}>
            {tag}
          </h1>
        </div>
        {!isFetching && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 600,
            color: tagColor, background: `${tagColor}18`,
            border: `1px solid ${tagColor}40`, borderRadius: "999px",
            padding: "7px 16px", whiteSpace: "nowrap",
          }}>
            {total} article{total !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Post grid */}
      {isError ? (
        <p style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "80px 0" }}>
          Failed to load posts.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {isFetching
              ? [1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)
              : posts.map((post) => <PostCard key={post.id} post={post} />)
            }
          </div>

          {/* Empty state */}
          {!isFetching && posts.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "1.25rem", color: "rgba(255,255,255,0.6)", margin: "0 0 12px" }}>
                No posts found
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", color: "rgba(255,255,255,0.35)", margin: 0 }}>
                There are no posts tagged with &quot;{tag}&quot; yet.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-10">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500,
                  color: page <= 1 ? "rgba(255,255,255,0.2)" : "#a5b4fc",
                  background: "rgba(80,70,229,0.08)", border: "1px solid rgba(80,70,229,0.2)",
                  borderRadius: "8px", padding: "8px 20px", cursor: page <= 1 ? "default" : "pointer",
                  transition: "background 0.15s",
                }}
              >
                Previous
              </button>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>
                {page} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500,
                  color: page >= totalPages ? "rgba(255,255,255,0.2)" : "#a5b4fc",
                  background: "rgba(80,70,229,0.08)", border: "1px solid rgba(80,70,229,0.2)",
                  borderRadius: "8px", padding: "8px 20px", cursor: page >= totalPages ? "default" : "pointer",
                  transition: "background 0.15s",
                }}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
