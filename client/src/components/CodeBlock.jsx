import { useState } from 'react';

let pyodideInstance = null;

async function getPyodide(codeText) {
  if (!pyodideInstance) {
    pyodideInstance = await window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
    });
  }
  const packages = [];
  if (codeText.includes('numpy')) packages.push('numpy');
  if (codeText.includes('sklearn')) packages.push('scikit-learn');
  if (packages.length > 0) {
    await pyodideInstance.loadPackage(packages);
  }
  return pyodideInstance;
}

export default function CodeBlock({ title, language = 'python', code }) {
  const [editableCode, setEditableCode] = useState(code);
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editableCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([editableCode], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setEditableCode(code);
    setOutput('');
  };

  const handleRun = async () => {
    if (!window.loadPyodide) {
      setOutput('Pyodide runtime is still loading. Please try again in a second.');
      return;
    }
    setRunning(true);
    setOutput('Loading Python runtime & ML packages (first run takes a few seconds)...');
    try {
      const py = await getPyodide(editableCode);
      py.runPython(`
import sys, io
sys.stdout = io.StringIO()
sys.stderr = sys.stdout
      `);
      await py.runPythonAsync(editableCode);
      const stdout = py.runPython('sys.stdout.getvalue()');
      setOutput(stdout || '(Code executed successfully with no print output)');
    } catch (err) {
      setOutput(`Error:\n${err.message}`);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="mt-3 rounded-lg border border-slate-700 bg-[#12141b] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[#1F2833] border-b border-slate-700">
        <span className="text-xs font-mono uppercase text-[#66FCF1]">
          {title} • {language} (Editable)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRun}
            disabled={running}
            className="px-3 py-1 text-xs font-semibold rounded bg-[#66FCF1] text-slate-950 hover:opacity-90 transition cursor-pointer disabled:opacity-50"
          >
            {running ? 'Running...' : '▶ Run Python'}
          </button>
          <button
            onClick={handleCopy}
            className="px-3 py-1 text-xs font-semibold rounded bg-[#00e676] text-slate-950 hover:opacity-90 transition cursor-pointer"
          >
            {copied ? '✓ Copied!' : 'Copy Code'}
          </button>
          <button
            onClick={handleDownload}
            className="px-2.5 py-1 text-xs font-semibold rounded bg-slate-800 text-slate-200 border border-slate-600 hover:border-slate-400 transition cursor-pointer"
          >
            ⬇ .py
          </button>
          {editableCode !== code && (
            <button
              onClick={handleReset}
              className="px-2.5 py-1 text-xs rounded bg-slate-800 text-amber-300 border border-slate-600 hover:border-amber-400 transition cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <textarea
        value={editableCode}
        onChange={(e) => setEditableCode(e.target.value)}
        rows={Math.min(18, Math.max(6, editableCode.split('\n').length))}
        spellCheck={false}
        className="w-full p-4 text-xs sm:text-sm text-slate-200 bg-[#12141b] font-mono leading-relaxed focus:outline-none resize-y"
      />

      {output && (
        <div className="border-t border-slate-700 bg-black/80 p-3.5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#00e676]">Console Output</span>
            <button onClick={() => setOutput('')} className="text-[11px] text-slate-400 hover:text-white cursor-pointer">
              Clear
            </button>
          </div>
          <pre className="text-xs text-emerald-300 font-mono whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}