import { useParams, Link } from 'react-router-dom';

export default function PostPage({ posts, onDelete }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <div className="p-6 text-white">Post not found</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-4 neon-title">{post.title}</h1>
      <p className="text-gray-300 whitespace-pre-line">{post.content}</p>

      <div className="flex gap-4 mt-6">
        <Link to={`/edit/${post.id}`} className="text-yellow-400 hover:underline">Edit</Link>
        <button onClick={() => onDelete(post.id)} className="text-red-400 hover:underline">Delete</button>
        <Link to="/" className="text-blue-400 hover:underline">Back</Link>
      </div>
    </div>
  );
}
