import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

import Navbar from './components/Navbar';
import GlobalSearch from './components/GlobalSearch';
import AiTutor from './components/AiTutor';
import Footer from './components/Footer';
import XpCelebration from './components/XpCelebration';
import AuthModal from './pages/AuthModal';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import Leaderboard from './pages/Leaderboard';
import VerifyCertificate from './pages/VerifyCertificate';

import AiOverview from './pages/ai/AiOverview';
import AiTools from './pages/ai/AiTools';
import AiCourses from './pages/ai/AiCourses';
import AiProjects from './pages/ai/AiProjects';
import AiInterview from './pages/ai/AiInterview';
import AiQuiz from './pages/ai/AiQuiz';

import MlOverview from './pages/ml/MlOverview';
import MlTools from './pages/ml/MlTools';
import MlCourses from './pages/ml/MlCourses';
import MlProjects from './pages/ml/MlProjects';
import MlInterview from './pages/ml/MlInterview';
import MlQuiz from './pages/ml/MlQuiz';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('aiml_user')));
  const [token, setToken] = useState(() => localStorage.getItem('aiml_token'));
  const [xp, setXp] = useState(20);
  const [xpEvent, setXpEvent] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [notesMap, setNotesMap] = useState({});

  const triggerCelebration = (label) => {
    setXpEvent({ id: Date.now(), label });
  };

  useEffect(() => {
    if (!token) {
      setCompletedIds([]);
      setBookmarkedIds([]);
      setCompletedExercises([]);
      setNotesMap({});
      setXp(20);
      return;
    }
    axios
      .get(`${import.meta.env.VITE_API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setXp(res.data.xp || 20);
        setCompletedIds(res.data.completedCourses.map((c) => c._id));
        setBookmarkedIds(res.data.bookmarkedProjects.map((p) => p._id));
        setCompletedExercises(res.data.completedExercises || []);
        const map = {};
        (res.data.courseNotes || []).forEach((n) => {
          map[n.courseId] = n.note;
        });
        setNotesMap(map);
      })
      .catch(() => handleLogout());
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('aiml_token');
    localStorage.removeItem('aiml_user');
    setUser(null);
    setToken(null);
  };

  const handleToggleCourse = async (courseId) => {
    const wasDone = completedIds.includes(courseId);
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/auth/toggle-course/${courseId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setCompletedIds(res.data.completedCourses);
    setXp(res.data.xp);
    if (!wasDone) triggerCelebration('+50 XP • Course Completed!');
  };

  const handleToggleProject = async (projectId) => {
    const wasSaved = bookmarkedIds.includes(projectId);
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/auth/toggle-project/${projectId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setBookmarkedIds(res.data.bookmarkedProjects);
    setXp(res.data.xp);
    if (!wasSaved) triggerCelebration('+20 XP • Project Saved!');
  };

  const handleSaveNote = async (courseId, note) => {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/auth/save-note/${courseId}`,
      { note },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNotesMap((prev) => ({ ...prev, [courseId]: note }));
  };

  return (
    <BrowserRouter>
      <XpCelebration event={xpEvent} />

      <div className="min-h-screen flex flex-col justify-between pt-24 md:pt-14">
        <div>
          <Navbar
            user={user}
            xp={xp}
            onOpenAuth={() => setAuthOpen(true)}
            onLogout={handleLogout}
            onOpenSearch={() => setSearchOpen(true)}
          />

          <Routes>
            <Route path="/" element={<Navigate to="/ai" replace />} />

            {/* Separated AI Folder Routes */}
            <Route
              path="/ai"
              element={
                <AiOverview
                  user={user}
                  token={token}
                  completedExercises={completedExercises}
                  onExerciseComplete={(list, newXp) => {
                    setCompletedExercises(list);
                    setXp(newXp);
                    triggerCelebration('+25 XP • Exercise Solved!');
                  }}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route path="/ai/tools" element={<AiTools />} />
            <Route
              path="/ai/courses"
              element={
                <AiCourses
                  user={user}
                  token={token}
                  completedIds={completedIds}
                  notesMap={notesMap}
                  onToggleCourse={handleToggleCourse}
                  onSaveNote={handleSaveNote}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route
              path="/ai/projects"
              element={
                <AiProjects
                  user={user}
                  bookmarkedIds={bookmarkedIds}
                  onToggleProject={handleToggleProject}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route path="/ai/interview" element={<AiInterview />} />
            <Route
              path="/ai/quiz"
              element={<AiQuiz user={user} token={token} onOpenAuth={() => setAuthOpen(true)} />}
            />

            {/* Separated ML Folder Routes */}
            <Route
              path="/ml"
              element={
                <MlOverview
                  user={user}
                  token={token}
                  completedExercises={completedExercises}
                  onExerciseComplete={(list, newXp) => {
                    setCompletedExercises(list);
                    setXp(newXp);
                    triggerCelebration('+25 XP • Exercise Solved!');
                  }}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route path="/ml/tools" element={<MlTools />} />
            <Route
              path="/ml/courses"
              element={
                <MlCourses
                  user={user}
                  token={token}
                  completedIds={completedIds}
                  notesMap={notesMap}
                  onToggleCourse={handleToggleCourse}
                  onSaveNote={handleSaveNote}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route
              path="/ml/projects"
              element={
                <MlProjects
                  user={user}
                  bookmarkedIds={bookmarkedIds}
                  onToggleProject={handleToggleProject}
                  onOpenAuth={() => setAuthOpen(true)}
                />
              }
            />
            <Route path="/ml/interview" element={<MlInterview />} />
            <Route
              path="/ml/quiz"
              element={<MlQuiz user={user} token={token} onOpenAuth={() => setAuthOpen(true)} />}
            />

            {/* Platform Routes */}
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/verify/:certificateId" element={<VerifyCertificate />} />
            <Route path="/profile" element={<Profile token={token} onLogout={handleLogout} />} />
            <Route path="/admin" element={<AdminDashboard user={user} token={token} />} />

            {/* Fallback Redirect */}
            <Route path="*" element={<Navigate to="/ai" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>

      <AiTutor />

      <GlobalSearch
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpen={() => setSearchOpen(true)}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={(u, t) => {
          setUser(u);
          setToken(t);
        }}
      />
    </BrowserRouter>
  );
}