
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Send, 
  Paperclip, 
  MoreVertical, 
  Lock, 
  User as UserIcon,
  Clock,
  CheckCircle2,
  Trash2,
  Zap,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useAppContext } from '../App';
import { TicketStatus, TicketPriority, Comment, UserRole } from '../types';
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../constants';
import { getTicketSummary, generateSmartReply } from '../geminiService';

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateTicket, user } = useAppContext();
  const [commentText, setCommentText] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [aiSummary, setAiSummary] = useState<any>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const ticket = tickets.find(t => t.id === id);

  useEffect(() => {
    if (ticket && !aiSummary) {
      handleGenerateSummary();
    }
  }, [ticket]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [ticket?.comments]);

  if (!ticket) return <div>Ticket not found</div>;

  const handleGenerateSummary = async () => {
    setLoadingAi(true);
    const summary = await getTicketSummary(
      ticket.subject, 
      ticket.description, 
      ticket.comments.map(c => c.text)
    );
    setAiSummary(summary);
    setLoadingAi(false);
  };

  const handleSmartReply = async () => {
    setLoadingAi(true);
    const context = `Ticket Subject: ${ticket.subject}. Description: ${ticket.description}`;
    const reply = await generateSmartReply(context, ticket.comments[ticket.comments.length - 1]?.text || ticket.description);
    setCommentText(reply);
    setLoadingAi(false);
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      ticketId: ticket.id,
      authorId: user?.id || 'sys',
      authorName: user?.name || 'System',
      authorRole: user?.role || UserRole.AGENT,
      text: commentText,
      isInternal: isInternal,
      createdAt: new Date().toISOString()
    };

    updateTicket({
      ...ticket,
      comments: [...ticket.comments, newComment],
      updatedAt: new Date().toISOString()
    });

    setCommentText('');
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Left Column: Conversation */}
      <div className="flex-1 flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Detail Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/tickets')}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">{ticket.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${STATUS_CONFIG[ticket.status].color}`}>
                  {ticket.status}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-800 line-clamp-1">{ticket.subject}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
              <CheckCircle2 size={18} />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Conversation Thread */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {/* Initial Description */}
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center text-slate-500 font-bold">
              {ticket.customerName[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900">{ticket.customerName}</span>
                <span className="text-xs text-slate-400">{new Date(ticket.createdAt).toLocaleString()}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-slate-700 leading-relaxed border border-slate-100">
                {ticket.description}
              </div>
            </div>
          </div>

          {/* Comments */}
          {ticket.comments.map((comment) => (
            <div key={comment.id} className={`flex gap-4 ${comment.isInternal ? 'opacity-80' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-white shadow-sm ${
                comment.authorRole === UserRole.CUSTOMER ? 'bg-indigo-400' : 'bg-slate-700'
              }`}>
                {comment.authorName[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{comment.authorName}</span>
                    {comment.isInternal && (
                      <span className="flex items-center gap-1 text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold uppercase">
                        <Lock size={10} /> Internal Note
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400">{new Date(comment.createdAt).toLocaleString()}</span>
                </div>
                <div className={`p-4 rounded-xl text-slate-700 leading-relaxed border ${
                  comment.authorRole === UserRole.CUSTOMER ? 'bg-slate-50 border-slate-100' : 'bg-indigo-50 border-indigo-100'
                }`}>
                  {comment.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reply Area */}
        <div className="p-4 bg-slate-50 border-t border-slate-100">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500 transition-all shadow-sm">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 bg-slate-50">
              <button 
                onClick={() => setIsInternal(false)}
                className={`text-xs font-semibold px-2 py-1 rounded ${!isInternal ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-200'}`}
              >
                Reply to Customer
              </button>
              <button 
                onClick={() => setIsInternal(true)}
                className={`text-xs font-semibold px-2 py-1 rounded flex items-center gap-1 ${isInternal ? 'bg-amber-500 text-white' : 'text-slate-500 hover:bg-slate-200'}`}
              >
                <Lock size={12} /> Internal Note
              </button>
              <div className="flex-1"></div>
              <button 
                onClick={handleSmartReply}
                disabled={loadingAi}
                className="flex items-center gap-1.5 text-indigo-600 text-xs font-bold hover:bg-indigo-50 px-2 py-1 rounded transition-colors disabled:opacity-50"
              >
                <Zap size={14} className="fill-indigo-600" /> Smart Reply
              </button>
            </div>
            <textarea 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={isInternal ? "Write a private note for your team..." : "Write a response to the customer..."}
              className="w-full p-4 min-h-[100px] outline-none text-sm text-slate-700 resize-none"
            />
            <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border-t border-slate-100">
              <div className="flex items-center gap-1">
                <button className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors">
                  <Paperclip size={18} />
                </button>
              </div>
              <button 
                onClick={handleAddComment}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-sm"
              >
                Send Message <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Ticket Info & AI Summary */}
      <div className="w-80 flex flex-col gap-6">
        {/* Ticket Metadata */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3">Properties</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Status</label>
              <div className="relative group">
                <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium ${STATUS_CONFIG[ticket.status].color}`}>
                  <span className="flex items-center gap-2">
                    {STATUS_CONFIG[ticket.status].icon}
                    {STATUS_CONFIG[ticket.status].label}
                  </span>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Priority</label>
              <div className="relative group">
                <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 text-sm font-medium ${PRIORITY_CONFIG[ticket.priority].color}`}>
                  <span className="flex items-center gap-2">
                    {PRIORITY_CONFIG[ticket.priority].label}
                  </span>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Assigned To</label>
              <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-100">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs">
                  {ticket.assignedToName?.[0] || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{ticket.assignedToName || 'Unassigned'}</p>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Department</label>
              <p className="text-sm font-medium text-slate-700 px-2">{ticket.department}</p>
            </div>
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200 p-6 text-white overflow-hidden relative">
          <Sparkles className="absolute -top-4 -right-4 w-24 h-24 opacity-10 rotate-12" />
          <div className="flex items-center justify-between mb-4 relative">
            <h3 className="font-bold flex items-center gap-2">
              <Zap size={18} className="fill-white" /> AI Intelligence
            </h3>
            <button 
              onClick={handleGenerateSummary}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <RefreshCw size={14} className={loadingAi ? 'animate-spin' : ''} />
            </button>
          </div>
          
          {loadingAi ? (
            <div className="space-y-3 relative">
              <div className="h-4 bg-white/20 rounded animate-pulse w-full"></div>
              <div className="h-4 bg-white/20 rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-white/20 rounded animate-pulse w-5/6"></div>
            </div>
          ) : aiSummary ? (
            <div className="space-y-4 relative text-sm">
              <div>
                <p className="text-indigo-100 text-[10px] font-bold uppercase mb-1">Executive Summary</p>
                <p className="font-medium">{aiSummary.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-white/20 text-[10px] font-bold">SENTIMENT: {aiSummary.sentiment}</span>
                <span className="px-2 py-1 rounded bg-white/20 text-[10px] font-bold">CAT: {aiSummary.suggestedCategory}</span>
              </div>
              <div>
                <p className="text-indigo-100 text-[10px] font-bold uppercase mb-1">Next Best Actions</p>
                <ul className="space-y-1.5">
                  {aiSummary.nextSteps?.map((step: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full mt-1.5 flex-shrink-0"></div>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-xs text-indigo-100">No summary generated yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Fix: Added size prop to the RefreshCw component and used it to set SVG width/height
const RefreshCw = ({ className, size = 24 }: { className?: string; size?: number }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
);
