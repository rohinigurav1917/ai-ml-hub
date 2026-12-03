import { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import VideoEmbed from '../../components/VideoEmbed';

export default function AiCourses({ user, token, completedIds, notesMap, onToggleCourse, onSaveNote, onOpenAuth }) {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [noteText, setNoteText] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/ai/courses`).then((res) => {
      setCourses(res.data);
      if (res.data.length > 0) setSelected(res.data[0]);
    });
  }, []);

  useEffect(() => {
    if (!selected) return;
    setNoteText(notesMap[selected._id] || '');
    setNoteSaved(false);
    axios.get(`${import.meta.env.VITE_API_URL}/auth/comments/${selected._id}`).then((res) => setComments(res.data));
  }, [selected, notesMap]);

  const isDone = selected && completedIds.includes(selected._id);

  const handleNoteSubmit = async () => {
    if (!user) return onOpenAuth();
    await onSaveNote(selected._id, noteText);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!user) return onOpenAuth();
    if (!commentText.trim()) return;
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/auth/comments/${selected._id}`,
      { text: commentText },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setComments([res.data, ...comments]);
    setCommentText('');
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="AI" />
      <main className="flex-1 p-5 sm:p-8 max-w-6xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">AI Video Courses ({courses.length})</h1>
        <p className="text-sm text-slate-400 mb-6">Watch connected YouTube lessons, take notes, and join the Q&A discussion.</p>

        {selected && (
          <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-5 mb-8 space-y-5">
            <VideoEmbed youtubeId={selected.youtubeId} title={selected.title} />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#66FCF1] mb-1">
                  <span>{selected.level}</span>
                  <span>•</span>
                  <span>{selected.duration}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{selected.title}</h2>
                <p className="text-sm text-slate-300 mt-1">{selected.summary}</p>
              </div>

              <button
                onClick={() => (user ? onToggleCourse(selected._id) : onOpenAuth())}
                className={`px-4 py-2 rounded-lg text-xs font-bold shrink-0 cursor-pointer transition ${
                  isDone ? 'bg-emerald-600 text-white' : 'bg-[#00e676] text-slate-950 hover:opacity-90'
                }`}
              >
                {isDone ? '✓ Completed (+50 XP)' : 'Mark as Completed'}
              </button>
            </div>

            {/* Personal Study Notes */}
            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#66FCF1]">My Lesson Notes</span>
                <button
                  onClick={handleNoteSubmit}
                  className="px-3 py-1 rounded text-xs font-semibold bg-[#1F2833] text-[#00e676] border border-slate-700 hover:border-[#00e676] cursor-pointer"
                >
                  {noteSaved ? '✓ Note Saved!' : 'Save Note'}
                </button>
              </div>
              <textarea
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder={user ? 'Write key takeaways from this lesson...' : 'Login to save personal notes...'}
                className="w-full p-3 rounded-lg bg-[#12141b] border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-[#66FCF1]"
              />
            </div>

            {/* Lesson Discussion & Q&A */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Lesson Discussion & Q&A ({comments.length})
              </span>
              <form onSubmit={handlePostComment} className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Ask a question or share a tip about this video..."
                  className="flex-1 px-3 py-2 rounded-lg bg-[#12141b] border border-slate-700 text-xs text-white focus:outline-none"
                />
                <button type="submit" className="px-4 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs cursor-pointer">
                  Post
                </button>
              </form>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {comments.map((c) => (
                  <div key={c._id} className="p-2.5 rounded-lg bg-[#1F2833] border border-slate-700 text-xs">
                    <span className="font-bold text-[#66FCF1]">{c.userName}</span>
                    <p className="text-slate-200 mt-0.5">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => {
            const active = selected?._id === course._id;
            const completed = completedIds.includes(course._id);
            return (
              <button
                key={course._id}
                onClick={() => {
                  setSelected(course);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                  active ? 'bg-[#1F2833] border-[#00e676]' : 'bg-[#1a1c24] border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#66FCF1] font-semibold">{course.level} • {course.duration}</span>
                  {completed && <span className="text-[#00e676] font-bold">✓ Done</span>}
                </div>
                <h3 className="font-bold text-sm text-white line-clamp-2">{course.title}</h3>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}