
import React from 'react';
import { PolicyAnalysis } from '../types';

interface Props {
  analysis: PolicyAnalysis;
  schemeName: string;
  onBack: () => void;
}

export const PolicyIntelligence: React.FC<Props> = ({ analysis, schemeName, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-fade-in pb-20">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-1">Policy Intelligence System</h2>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter">{schemeName}</h1>
        </div>
        <button onClick={onBack} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-widest">Return to Console</button>
      </div>

      <section>
        <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 italic">📜 Policy Understanding Summary</h3>
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Clause / Section</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Rule Extracted</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400">Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {analysis.summary.map((row, i) => (
                <tr key={i} className="text-sm">
                  <td className="px-6 py-4 font-bold text-slate-900">{row.section}</td>
                  <td className="px-6 py-4 text-slate-600 leading-relaxed">{row.rule}</td>
                  <td className="px-6 py-4 font-medium text-blue-600">{row.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 italic">✅ Eligibility Determination</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.eligibility.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-xs font-black text-slate-400 uppercase mb-2">Condition: {item.condition}</p>
                <p className="text-sm text-slate-800 font-medium mb-4 leading-relaxed">{item.logic}</p>
              </div>
              <span className={`self-start px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                item.status === 'Met' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-50 text-red-500'
              }`}>{item.status}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-10">
          <section>
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 italic">🛠️ Action Plan Derived from Policy</h3>
            <div className="space-y-4">
              {analysis.actions.map((action, i) => (
                <div key={i} className="bg-slate-900 text-white p-5 rounded-2xl flex gap-4 items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-black italic text-xs">0{i+1}</div>
                  <p className="text-sm font-bold uppercase tracking-tight">{action}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 italic">⚠️ Policy Risks & Ambiguities</h3>
            <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <h4 className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2">Clause Ambiguity</h4>
                  <p className="text-sm text-amber-900 font-medium">{analysis.risks.ambiguity}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2">Interpretation Risk</h4>
                  <p className="text-sm text-amber-900 font-medium">{analysis.risks.interpretation}</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2">Implementation Risk</h4>
                  <p className="text-sm text-amber-900 font-medium">{analysis.risks.implementation}</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 space-y-10">
          <section>
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2 italic">📄 Policy-Required Documents</h3>
            <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-8">
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Mandatory</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.documents.mandatory.map(d => <span key={d} className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg uppercase">{d}</span>)}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Conditional</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.documents.conditional.map(d => <span key={d} className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-lg uppercase border border-blue-100">{d}</span>)}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Optional</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.documents.optional.map(d => <span key={d} className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-lg uppercase border border-slate-100">{d}</span>)}
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-black text-emerald-800 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                  🔄 Re-evaluation Trigger
                </h3>
                <p className="text-sm text-emerald-900 font-bold">{analysis.reevaluation.trigger}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-emerald-800/60 uppercase">Scheduled</p>
                <p className="text-lg font-black text-emerald-900 tabular-nums">{analysis.reevaluation.date}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
