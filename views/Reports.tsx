
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import { FileDown, Calendar, Filter, User as UserIcon } from 'lucide-react';

const resolutionData = [
  { agent: 'Alex J.', resolved: 45, time: 28 },
  { agent: 'Sarah S.', resolved: 52, time: 24 },
  { agent: 'Bob W.', resolved: 38, time: 35 },
  { agent: 'Julia C.', resolved: 41, time: 30 },
  { agent: 'Kevin M.', resolved: 29, time: 42 },
];

export default function Reports() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Performance Reports</h1>
          <p className="text-slate-500">Measure team efficiency and SLA compliance.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600">
            <Calendar size={16} /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">
            <FileDown size={16} /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-slate-800">Agent Resolution Volume</h2>
            <button className="text-xs text-indigo-600 font-bold hover:underline">Details</button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="agent" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="resolved" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-slate-800">Avg. Resolution Time (Hours)</h2>
            <button className="text-xs text-indigo-600 font-bold hover:underline">Details</button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="agent" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="time" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">SLA Compliance Matrix</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-emerald-50 rounded-2xl border border-emerald-100">
            <p className="text-xs font-bold text-emerald-600 uppercase mb-2">First Response SLA</p>
            <p className="text-4xl font-black text-emerald-800">98.4%</p>
            <p className="text-xs text-emerald-600 mt-2 flex items-center justify-center gap-1">
              <span className="font-bold">Excellent</span> vs 95% Target
            </p>
          </div>
          <div className="text-center p-8 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-xs font-bold text-blue-600 uppercase mb-2">Resolution SLA</p>
            <p className="text-4xl font-black text-blue-800">92.1%</p>
            <p className="text-xs text-blue-600 mt-2 flex items-center justify-center gap-1">
              <span className="font-bold">Good</span> vs 90% Target
            </p>
          </div>
          <div className="text-center p-8 bg-rose-50 rounded-2xl border border-rose-100">
            <p className="text-xs font-bold text-rose-600 uppercase mb-2">Breach Escalations</p>
            <p className="text-4xl font-black text-rose-800">4</p>
            <p className="text-xs text-rose-600 mt-2 flex items-center justify-center gap-1">
              <span className="font-bold">Needs Attention</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
