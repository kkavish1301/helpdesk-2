
import React, { useState } from 'react';
import { HelpCircle, Mail, Lock, Eye, EyeOff, User as UserIcon, Shield, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { useAppContext } from '../App';
import { UserRole } from '../types';

export default function AuthView() {
  const { login, register } = useAppContext();
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState('admin@omnidesk.pro');
  const [password, setPassword] = useState('password');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isRegister) {
        await register(name, email, password, role);
      } else {
        await login(email, password);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row items-center justify-center p-6 gap-12">
      {/* Brand Side */}
      <div className="hidden lg:flex flex-col max-w-md animate-in slide-in-from-left duration-700">
        <div className="bg-indigo-600 p-4 rounded-2xl text-white w-16 h-16 flex items-center justify-center shadow-xl shadow-indigo-100 mb-8">
          <HelpCircle size={32} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Modern Helpdesk for <br />
          <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">High Performance</span> Teams.
        </h1>
        <p className="text-slate-500 text-lg mt-6 leading-relaxed">
          Centralize customer support, track SLAs, and leverage AI insights to resolve issues faster.
        </p>
        <div className="mt-12 space-y-4">
          <div className="flex items-center gap-4 text-slate-700 font-medium">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">✓</div>
            Enterprise RBAC Management
          </div>
          <div className="flex items-center gap-4 text-slate-700 font-medium">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">✓</div>
            AI-Powered Ticket Summaries
          </div>
          <div className="flex items-center gap-4 text-slate-700 font-medium">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">✓</div>
            Automated SLA Escalation
          </div>
        </div>
      </div>

      {/* Auth Form Side */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 p-8 md:p-10 animate-in fade-in duration-500">
        <div className="flex flex-col mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {isRegister ? 'Create Workspace Account' : 'Welcome Back'}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {isRegister ? 'Join your team and start managing tickets.' : 'Enter your credentials to access your dashboard.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm animate-in shake duration-300">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
              {!isRegister && <button type="button" className="text-xs font-bold text-indigo-600 hover:underline">Forgot?</button>}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                placeholder="••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Request Role</label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 appearance-none bg-no-repeat bg-[right_1rem_center]"
                >
                  <option value={UserRole.CUSTOMER}>Customer Portal</option>
                  <option value={UserRole.AGENT}>Support Agent</option>
                  <option value={UserRole.MANAGER}>Support Manager</option>
                  <option value={UserRole.ADMIN}>Administrator</option>
                </select>
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {isRegister ? 'Complete Registration' : 'Sign In to Dashboard'}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500 font-medium">
            {isRegister ? 'Already have an account?' : 'New to OmniDesk?'}
            <button 
              onClick={() => setIsRegister(!isRegister)}
              className="text-indigo-600 font-bold ml-2 hover:underline decoration-2"
            >
              {isRegister ? 'Sign In' : 'Join Your Team'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
