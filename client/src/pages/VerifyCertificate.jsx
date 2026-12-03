import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function VerifyCertificate() {
  const { certificateId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/auth/verify/${certificateId}`)
      .then((res) => setData(res.data))
      .catch(() => setError(true));
  }, [certificateId]);

  return (
    <div className="max-w-xl mx-auto p-6 sm:p-12">
      <div className="bg-[#1a1c24] border border-slate-700 rounded-2xl p-8 text-center shadow-2xl">
        {error ? (
          <>
            <p className="text-3xl mb-2">❌</p>
            <h1 className="text-xl font-extrabold text-red-400">Invalid Certificate ID</h1>
            <p className="text-sm text-slate-400 mt-2">No verified credential matches <code>{certificateId}</code>.</p>
          </>
        ) : !data ? (
          <p className="text-slate-400">Verifying credential...</p>
        ) : (
          <>
            <span className="px-3 py-1 rounded-full bg-emerald-950 border border-[#00e676] text-[#00e676] text-xs font-bold">
              ✓ VERIFIED CREDENTIAL
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-4">{data.holderName}</h1>
            <p className="text-sm text-slate-300 mt-2">
              Successfully completed the <strong>{data.track === 'AI' ? 'Artificial Intelligence' : 'Machine Learning'}</strong> Certification Assessment with a score of <strong>{data.score}%</strong>.
            </p>
            <div className="mt-6 p-3 rounded-lg bg-[#1F2833] text-xs font-mono text-slate-400">
              ID: {data.certificateId} • Issued {new Date(data.issuedAt).toLocaleDateString()}
            </div>
          </>
        )}
        <Link to="/ai" className="inline-block mt-6 text-xs text-[#66FCF1] underline">
          Explore AI/ML Hub →
        </Link>
      </div>
    </div>
  );
}