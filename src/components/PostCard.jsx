import { Link } from 'react-router-dom';

export default function PostCard({ post, onDelete }) {
  return (
    <article className="relative rounded-lg p-6 border-2 border-[#5d4a86] bg-card-dark shadow-[0_6px_0_rgba(120,75,170,0.06)]">
      <div className="flex">
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold text-accent-cyan neon-title">{post.title}</h2>
          <p className="mt-3 text-sm text-muted max-w-3xl">{post.shortDesc}</p>

          <div className="mt-4 flex gap-4 items-center">
            <Link to={`/post/${post.id}`} className="text-sm font-semibold text-neon-purple hover:underline">Read More</Link>
          </div>
        </div>

        <div className="ml-6 flex flex-col items-center gap-3">
          <Link to={`/edit/${post.id}`} className="w-9 h-9 rounded-md flex items-center justify-center bg-transparent border hover:bg-white/6 card-focus" title="Edit">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M3 21l3-1 11-11 1-3-3 1L4 20z" stroke="#f7c87b" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>

          <button onClick={() => onDelete(post.id)} className="w-9 h-9 rounded-md flex items-center justify-center bg-transparent border hover:bg-white/6 card-focus" title="Delete">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6M10 6V4a2 2 0 012-2h0a2 2 0 012 2v2" stroke="#f7c87b" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-lg" style={{ boxShadow: "0 0 0 1px var(--card-outline) inset" }} />
    </article>
  );
}
