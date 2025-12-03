import { Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import PostPage from './pages/PostPage';
import NewPost from './pages/NewPost';
import EditPost from './pages/EditPost';
import initialPosts from './posts';

export default function App() {
  // store posts in local state and persist to localStorage
  const [posts, setPosts] = useState(() => {
    try {
      const raw = localStorage.getItem('neon_posts_v1');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return initialPosts;
  });

  useEffect(()=>{
    try { localStorage.setItem('neon_posts_v1', JSON.stringify(posts)); } catch(e) {}
  }, [posts]);

  const createPost = (post) => {
    setPosts((prev)=>[post, ...prev]);
  };

  const updatePost = (updated) => {
    setPosts((prev)=> prev.map(p=> p.id === updated.id ? updated : p));
  };

  const deletePost = (id) => {
    if (confirm('Delete this post?')) {
      setPosts((prev)=> prev.filter(p=> p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark text-white p-6 lg:p-10 font-sans">
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between border-b border-[#4a3f6b] pb-4">
          <h1 className="text-3xl font-extrabold">Window Title</h1>
          <nav className="flex gap-4 text-sm">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/new" className="hover:underline">New Post</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Home posts={posts} onDelete={deletePost} />} />
          <Route path="/post/:id" element={<PostPage posts={posts} onDelete={deletePost} />} />
          <Route path="/new" element={<NewPost onCreate={createPost} />} />
          <Route path="/edit/:id" element={<EditPost posts={posts} onUpdate={updatePost} />} />
        </Routes>
      </main>
    </div>
  );
}
