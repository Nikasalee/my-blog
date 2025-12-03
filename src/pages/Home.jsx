import PostCard from '../components/PostCard';

export default function Home({ posts, onDelete }) {
  return (
    <main className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="rounded border border-[#3a2f52] p-4 bg-gradient-to-b from-transparent to-[#0f0d12]/30">
          <p className="text-sm text-muted">Latest posts</p>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>
    </main>
  );
}
