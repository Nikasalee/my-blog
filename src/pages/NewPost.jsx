import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NewPost({ onCreate }) {
  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const newPost = {
      id: Date.now(),
      title: title.trim(),
      shortDesc: shortDesc.trim(),
      content: content.trim(),
    };
    onCreate(newPost);
    navigate('/');
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-card-dark rounded-lg">
      <h2 className="text-2xl font-bold mb-4 neon-title">Create New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="w-full p-2 rounded text-black" required/>
        <input value={shortDesc} onChange={(e)=>setShortDesc(e.target.value)} placeholder="Short description" className="w-full p-2 rounded text-black" required/>
        <textarea value={content} onChange={(e)=>setContent(e.target.value)} placeholder="Full content" rows={8} className="w-full p-2 rounded text-black" required/>
        <div className="flex gap-3">
          <button type="submit" className="px-4 py-2 bg-accent-cyan text-black font-bold rounded">Publish</button>
        </div>
      </form>
    </div>
  );
}
