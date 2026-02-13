
import React, { useState } from 'react';
import { BookOpen, Search, Plus, ExternalLink, ChevronRight, FileText, Folder } from 'lucide-react';

const CATEGORIES = [
  { id: 'c1', name: 'Getting Started', count: 12, icon: <Folder className="text-blue-500" /> },
  { id: 'c2', name: 'Billing & Subscriptions', count: 8, icon: <Folder className="text-green-500" /> },
  { id: 'c3', name: 'Security & Privacy', count: 15, icon: <Folder className="text-red-500" /> },
  { id: 'c4', name: 'Platform Features', count: 24, icon: <Folder className="text-purple-500" /> },
  { id: 'c5', name: 'Integrations', count: 9, icon: <Folder className="text-orange-500" /> },
  { id: 'c6', name: 'Troubleshooting', count: 31, icon: <Folder className="text-slate-500" /> },
];

const RECENT_ARTICLES = [
  { id: 'a1', title: 'How to set up SSO with Azure AD', views: 1240, category: 'Security' },
  { id: 'a2', title: 'Managing user roles and permissions', views: 890, category: 'Getting Started' },
  { id: 'a3', title: 'Troubleshooting common connection errors', views: 2310, category: 'Troubleshooting' },
];

export default function KnowledgeBase() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Knowledge Base</h1>
          <p className="text-slate-500">Publish guides and FAQs for your customers.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
          <Plus size={18} /> New Article
        </button>
      </div>

      <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">How can we help you today?</h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for articles, guides, and tutorials..." 
              className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-800 focus:ring-4 focus:ring-white/20 outline-none shadow-xl"
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-indigo-100">
            <span>Popular:</span>
            <button className="hover:underline">VPN Setup</button>
            <button className="hover:underline">Billing FAQ</button>
            <button className="hover:underline">API Documentation</button>
          </div>
        </div>
        <BookOpen className="absolute -bottom-6 -right-6 w-48 h-48 opacity-10 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                {cat.icon}
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{cat.name}</h3>
            <p className="text-sm text-slate-500 mt-1">{cat.count} articles published</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText size={20} className="text-indigo-600" />
            Trending Articles
          </h2>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {RECENT_ARTICLES.map((article) => (
                <div key={article.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer group">
                  <div>
                    <h4 className="font-semibold text-slate-800 group-hover:text-indigo-600">{article.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{article.category}</span>
                      <span className="text-xs text-slate-400">{article.views} views</span>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-900">Internal Wiki</h2>
          <div className="bg-slate-800 rounded-xl p-6 text-white">
            <p className="text-sm text-slate-400 mb-4 font-medium uppercase tracking-wider">Agent Handbooks</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm hover:text-indigo-300 cursor-pointer">
                <FileText size={16} /> Incident Response Protocol
              </li>
              <li className="flex items-center gap-3 text-sm hover:text-indigo-300 cursor-pointer">
                <FileText size={16} /> Refund Approval Flow
              </li>
              <li className="flex items-center gap-3 text-sm hover:text-indigo-300 cursor-pointer">
                <FileText size={16} /> Escalation Contact Matrix
              </li>
            </ul>
            <button className="w-full mt-6 py-2 border border-slate-600 rounded-lg text-xs font-bold hover:bg-slate-700 transition-colors">
              VIEW AGENT PORTAL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
