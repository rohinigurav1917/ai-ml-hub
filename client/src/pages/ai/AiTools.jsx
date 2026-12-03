import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

export default function AiTools() {
  const [toolsData, setToolsData] = useState({ top10: [], allTools: [] });
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [copiedCmd, setCopiedCmd] = useState('');
  const [activeTool, setActiveTool] = useState(null);
  const { hash } = useLocation();

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/ai/tools`).then((res) => setToolsData(res.data));
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash, toolsData]);

  const categories = ['All', ...new Set(toolsData.allTools.map((t) => t.subCategory))];

  const filteredAll = toolsData.allTools.filter((t) => {
    const matchesCat = selectedCat === 'All' || t.subCategory === selectedCat;
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.subCategory.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const copyInstall = async (e, cmd) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(''), 1800);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="AI" />
      <main className="flex-1 w-full p-4 sm:p-8 max-w-6xl mx-auto space-y-10">
        {/* Top 10 Most Important Tools */}
        <section id="top10" className="scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#00e676]">
                ⚡ Essential Ecosystem
              </span>
              <h1 className="text-xl sm:text-3xl font-extrabold text-white mt-0.5">
                Top 10 Most Important AI Tools
              </h1>
            </div>
            <span className="text-xs text-slate-400 bg-[#1a1c24] px-3 py-1.5 rounded-full border border-slate-800">
              Click any card to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {toolsData.top10.map((tool, idx) => (
              <div
                key={tool._id}
                onClick={() => setActiveTool(tool)}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="animate-card-pop tool-card-glow group relative bg-linear-to-b from-[#1d202a] to-[#161821] border border-slate-800 hover:border-[#00e676] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Top Rank Badge */}
                <span className="absolute top-3 right-3 text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-900/90 text-[#00e676] border border-slate-700 group-hover:border-[#00e676] transition">
                  #{tool.rank}
                </span>

                <div>
                  <div className="flex items-center gap-3.5 mb-3 pr-10">
                    <div className="w-12 h-12 rounded-xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <img
                        src={tool.image}
                        alt={tool.name}
                        className="w-full h-full object-contain"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=AI'; }}
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#66FCF1] truncate">
                        {tool.subCategory}
                      </span>
                      <h3 className="font-bold text-white text-sm sm:text-base truncate group-hover:text-[#00e676] transition-colors">
                        {tool.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {tool.description}
                  </p>
                </div>

                {tool.installCmd && (
                  <div className="flex items-center justify-between bg-[#101218] px-3 py-2 rounded-lg border border-slate-800 group-hover:border-slate-700 text-xs font-mono">
                    <span className="text-slate-300 truncate">
                      <span className="text-[#00e676] mr-1.5">$</span>
                      {tool.installCmd}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => copyInstall(e, tool.installCmd)}
                      className="px-2 py-0.5 rounded bg-[#1F2833] text-[#00e676] font-bold ml-2 shrink-0 hover:bg-[#00e676] hover:text-slate-950 active:scale-95 transition cursor-pointer"
                    >
                      {copiedCmd === tool.installCmd ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* All Available Tools Directory */}
        <section id="all" className="scroll-mt-28 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#66FCF1]">
                All Available AI Tools ({filteredAll.length})
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Filter by domain, switch layouts, copy CLI commands, or inspect tool details.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                placeholder="Search AI tools..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full sm:w-60 px-3.5 py-2 rounded-lg bg-[#1F2833] border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00e676] transition"
              />

              {/* Interactive Grid / Table View Toggle */}
              <div className="hidden md:flex bg-[#12141b] p-1 rounded-lg border border-slate-800">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#00e676] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    viewMode === 'table' ? 'bg-[#00e676] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Table
                </button>
              </div>
            </div>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer active:scale-95 transition-all duration-200 ${
                  selectedCat === cat
                    ? 'bg-[#00e676] text-slate-950 shadow-md shadow-emerald-950/50 scale-105'
                    : 'bg-[#1F2833] text-slate-300 border border-slate-700 hover:border-[#00e676]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Cards Grid (Always on Mobile, Default on Desktop) */}
          <div className={`${viewMode === 'table' ? 'md:hidden' : 'grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5`}>
            {filteredAll.map((tool, idx) => (
              <div
                key={`${selectedCat}-${tool._id}`}
                onClick={() => setActiveTool(tool)}
                style={{ animationDelay: `${Math.min(idx * 35, 350)}ms` }}
                className="animate-card-pop group p-4 rounded-xl bg-[#1F2833]/80 hover:bg-[#1F2833] border border-slate-700/80 hover:border-[#66FCF1] flex flex-col justify-between gap-3 transition-all duration-200 cursor-pointer hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={tool.image}
                        alt={tool.name}
                        className="w-8 h-8 rounded-lg bg-white p-1 object-contain shrink-0 group-hover:scale-110 transition-transform"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-white truncate group-hover:text-[#66FCF1] transition-colors">
                          {tool.name}
                        </h3>
                        <span className="text-[11px] font-semibold text-[#00e676]">{tool.subCategory}</span>
                      </div>
                    </div>
                    {tool.docsUrl && (
                      <a
                        href={tool.docsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-[#66FCF1] hover:text-slate-950 text-[11px] font-bold text-slate-200 transition shrink-0"
                      >
                        Docs ↗
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{tool.description}</p>
                </div>

                {tool.installCmd && (
                  <div className="flex items-center justify-between bg-[#12141b] px-2.5 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono">
                    <span className="text-slate-300 truncate">{tool.installCmd}</span>
                    <button
                      type="button"
                      onClick={(e) => copyInstall(e, tool.installCmd)}
                      className="text-[#00e676] font-bold ml-2 shrink-0 cursor-pointer"
                    >
                      {copiedCmd === tool.installCmd ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Table View (When toggled to Table) */}
          {viewMode === 'table' && (
            <div className="hidden md:block overflow-x-auto animate-fade-up">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1F2833] text-slate-300 uppercase text-xs">
                  <tr>
                    <th className="p-3">Tool</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Description</th>
                    <th className="p-3">Install / Docs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredAll.map((tool) => (
                    <tr
                      key={tool._id}
                      onClick={() => setActiveTool(tool)}
                      className="hover:bg-[#1F2833]/60 cursor-pointer transition"
                    >
                      <td className="p-3 font-semibold text-white whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <img src={tool.image} alt={tool.name} className="w-6 h-6 rounded bg-white p-0.5 object-contain" />
                          <span>{tool.name}</span>
                        </div>
                      </td>
                      <td className="p-3 text-[#66FCF1] whitespace-nowrap">{tool.subCategory}</td>
                      <td className="p-3 text-slate-300">{tool.description}</td>
                      <td className="p-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {tool.installCmd && (
                            <button
                              type="button"
                              onClick={(e) => copyInstall(e, tool.installCmd)}
                              className="px-2.5 py-1 rounded bg-[#12141b] border border-slate-700 text-xs font-mono text-[#00e676] hover:border-[#00e676] cursor-pointer"
                            >
                              {copiedCmd === tool.installCmd ? '✓ Copied' : 'pip copy'}
                            </button>
                          )}
                          {tool.docsUrl && (
                            <a
                              href={tool.docsUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="px-2.5 py-1 rounded bg-[#1F2833] text-xs text-slate-200 hover:text-[#66FCF1]"
                            >
                              Docs ↗
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Interactive Tool Quick-Inspect Modal */}
      {activeTool && (
        <div
          onClick={() => setActiveTool(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#1a1c24] border border-[#00e676] rounded-2xl p-6 shadow-2xl space-y-4 animate-fade-up"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <img
                  src={activeTool.image}
                  alt={activeTool.name}
                  className="w-12 h-12 rounded-xl bg-white p-2 object-contain"
                />
                <div>
                  <span className="text-xs font-bold uppercase text-[#00e676]">{activeTool.subCategory}</span>
                  <h3 className="text-xl font-extrabold text-white">{activeTool.name}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTool(null)}
                className="text-slate-400 hover:text-white text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">{activeTool.description}</p>

            {activeTool.installCmd && (
              <div className="bg-[#12141b] p-3 rounded-xl border border-slate-800 flex items-center justify-between font-mono text-xs">
                <span className="text-[#66FCF1]">$ {activeTool.installCmd}</span>
                <button
                  type="button"
                  onClick={(e) => copyInstall(e, activeTool.installCmd)}
                  className="px-3 py-1 rounded bg-[#00e676] text-slate-950 font-bold cursor-pointer"
                >
                  {copiedCmd === activeTool.installCmd ? '✓ Copied!' : 'Copy Command'}
                </button>
              </div>
            )}

            <div className="flex justify-end gap-2.5 pt-2">
              {activeTool.docsUrl && (
                <a
                  href={activeTool.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#66FCF1] text-slate-950 font-bold text-xs"
                >
                  Open Official Documentation ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveTool(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}