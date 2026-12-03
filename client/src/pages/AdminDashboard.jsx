import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard({ user, token }) {
  const [tab, setTab] = useState('courses');
  const [category, setCategory] = useState('AI');
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');

  // Form States
  const [toolForm, setToolForm] = useState({ name: '', subCategory: 'LLMs', image: '', description: '', isTop10: false, rank: 15 });
  const [courseForm, setCourseForm] = useState({ title: '', level: 'Beginner', duration: '1h 00m', youtubeId: '', summary: '' });
  const [projectForm, setProjectForm] = useState({ title: '', difficulty: 'Beginner', description: '', techStack: 'Python, Scikit-Learn', sourceCode: '' });

  const loadItems = async () => {
    const base = category.toLowerCase();
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/${base}/${tab}`);
    setItems(tab === 'tools' ? res.data.allTools : res.data);
  };

  useEffect(() => {
    loadItems();
  }, [tab, category]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto p-10 text-center">
        <h2 className="text-xl font-bold text-red-400">Admin Access Only</h2>
        <p className="text-sm text-slate-400 mt-2">
          Set <code>role: "admin"</code> on your user document in MongoDB Atlas to unlock content management.
        </p>
      </div>
    );
  }

  const headers = { Authorization: `Bearer ${token}` };

  const handleAdd = async (e) => {
    e.preventDefault();
    setMsg('');
    if (tab === 'tools') {
      await axios.post(`${import.meta.env.VITE_API_URL}/admin/tools`, { ...toolForm, category }, { headers });
      setToolForm({ name: '', subCategory: 'LLMs', image: '', description: '', isTop10: false, rank: 15 });
    } else if (tab === 'courses') {
      await axios.post(`${import.meta.env.VITE_API_URL}/admin/courses`, { ...courseForm, category }, { headers });
      setCourseForm({ title: '', level: 'Beginner', duration: '1h 00m', youtubeId: '', summary: '' });
    } else {
      const payload = {
        ...projectForm,
        category,
        techStack: projectForm.techStack.split(',').map((s) => s.trim()),
      };
      await axios.post(`${import.meta.env.VITE_API_URL}/admin/projects`, payload, { headers });
      setProjectForm({ title: '', difficulty: 'Beginner', description: '', techStack: 'Python, Scikit-Learn', sourceCode: '' });
    }
    setMsg(`Added new ${category} item!`);
    loadItems();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/admin/${tab}/${id}`, { headers });
    loadItems();
  };

  return (
    <div className="max-w-5xl mx-auto p-5 sm:p-8 space-y-6">
      <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase text-[#00e676]">Admin CMS</span>
          <h1 className="text-2xl font-extrabold text-white">Manage AI & ML Content</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {['AI', 'ML'].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
                category === c ? 'bg-[#66FCF1] text-slate-950' : 'bg-[#1F2833] text-slate-300'
              }`}
            >
              {c} Folder
            </button>
          ))}
          {['courses', 'projects', 'tools'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded text-xs font-bold uppercase cursor-pointer ${
                tab === t ? 'bg-[#00e676] text-slate-950' : 'bg-[#1F2833] text-slate-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Add Form */}
      <form onSubmit={handleAdd} className="bg-[#1a1c24] border border-slate-800 rounded-xl p-6 space-y-3">
        <h2 className="text-base font-bold text-white uppercase">Add New {category} {tab.slice(0, -1)}</h2>
        {msg && <p className="text-xs text-[#00e676]">{msg}</p>}

        {tab === 'courses' && (
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Course Title" value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input required placeholder="YouTube Video ID (e.g. aircAruvnKk)" value={courseForm.youtubeId} onChange={(e) => setCourseForm({ ...courseForm, youtubeId: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input placeholder="Duration (e.g. 1h 30m)" value={courseForm.duration} onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <select value={courseForm.level} onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white">
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
            <textarea required placeholder="Course Summary" value={courseForm.summary} onChange={(e) => setCourseForm({ ...courseForm, summary: e.target.value })} className="sm:col-span-2 p-2.5 rounded bg-[#1F2833] text-sm text-white" />
          </div>
        )}

        {tab === 'projects' && (
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Project Title" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input placeholder="Tech Stack (comma separated)" value={projectForm.techStack} onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input required placeholder="Short Description" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <select value={projectForm.difficulty} onChange={(e) => setProjectForm({ ...projectForm, difficulty: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white">
              <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
            <textarea required rows={5} placeholder="Paste Python Source Code..." value={projectForm.sourceCode} onChange={(e) => setProjectForm({ ...projectForm, sourceCode: e.target.value })} className="sm:col-span-2 p-2.5 rounded bg-[#12141b] font-mono text-xs text-white" />
          </div>
        )}

        {tab === 'tools' && (
          <div className="grid sm:grid-cols-2 gap-3">
            <input required placeholder="Tool Name" value={toolForm.name} onChange={(e) => setToolForm({ ...toolForm, name: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input required placeholder="Sub-Category (e.g. LLMs, Vision)" value={toolForm.subCategory} onChange={(e) => setToolForm({ ...toolForm, subCategory: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <input required placeholder="Logo Image URL" value={toolForm.image} onChange={(e) => setToolForm({ ...toolForm, image: e.target.value })} className="p-2.5 rounded bg-[#1F2833] text-sm text-white" />
            <label className="flex items-center gap-2 text-sm text-slate-300 px-2">
              <input type="checkbox" checked={toolForm.isTop10} onChange={(e) => setToolForm({ ...toolForm, isTop10: e.target.checked })} />
              Feature in Top 10 Tools
            </label>
            <textarea required placeholder="Tool Description" value={toolForm.description} onChange={(e) => setToolForm({ ...toolForm, description: e.target.value })} className="sm:col-span-2 p-2.5 rounded bg-[#1F2833] text-sm text-white" />
          </div>
        )}

        <button type="submit" className="px-5 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs cursor-pointer">
          + Publish to {category}
        </button>
      </form>

      {/* Existing Items List */}
      <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-6 space-y-2.5">
        <h3 className="text-sm font-bold text-slate-300 uppercase">Existing {category} {tab} ({items.length})</h3>
        {items.map((item) => (
          <div key={item._id} className="flex items-center justify-between p-3 rounded-lg bg-[#1F2833] border border-slate-700 text-sm">
            <span className="text-white font-medium">{item.title || item.name}</span>
            <button onClick={() => handleDelete(item._id)} className="px-2.5 py-1 rounded bg-red-900/60 text-red-300 text-xs hover:bg-red-800 cursor-pointer">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}