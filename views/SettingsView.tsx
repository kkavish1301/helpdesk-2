
import React from 'react';
import { Settings, Shield, Bell, Database, Globe, Sliders } from 'lucide-react';

const SettingGroup = ({ title, description, icon, children }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-start gap-4 mb-6">
      <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const SettingRow = ({ label, description, control }: any) => (
  <div className="flex items-center justify-between py-3 border-t border-slate-50">
    <div className="flex-1 pr-4">
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <p className="text-xs text-slate-500">{description}</p>
    </div>
    {control}
  </div>
);

export default function SettingsView() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
        <p className="text-slate-50">Configure global behavior and integrations.</p>
      </div>

      <SettingGroup 
        title="SLA Policies" 
        description="Define response and resolution targets based on priority."
        icon={<Sliders size={20} />}
      >
        <SettingRow 
          label="SLA Breach Notifications" 
          description="Notify managers 1 hour before an SLA breach." 
          control={<input type="checkbox" defaultChecked className="w-10 h-5 bg-indigo-600 rounded-full appearance-none relative cursor-pointer checked:bg-indigo-600" />}
        />
        <div className="space-y-2 mt-4">
          <div className="grid grid-cols-3 gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Priority</span>
            <span>Response (Min)</span>
            <span>Resolution (Min)</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <span className="text-sm font-bold text-red-600">Urgent</span>
            <input type="number" defaultValue={30} className="text-sm border border-slate-200 rounded px-2 py-1" />
            <input type="number" defaultValue={120} className="text-sm border border-slate-200 rounded px-2 py-1" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <span className="text-sm font-bold text-blue-600">Standard</span>
            <input type="number" defaultValue={240} className="text-sm border border-slate-200 rounded px-2 py-1" />
            <input type="number" defaultValue={1440} className="text-sm border border-slate-200 rounded px-2 py-1" />
          </div>
        </div>
      </SettingGroup>

      <SettingGroup 
        title="Security & Auth" 
        description="Manage system access and authentication protocols."
        icon={<Shield size={20} />}
      >
        <SettingRow 
          label="Two-Factor Authentication" 
          description="Require 2FA for all administrative roles." 
          control={<button className="text-sm text-indigo-600 font-bold">Enabled</button>}
        />
        <SettingRow 
          label="Session Timeout" 
          description="Auto logout after period of inactivity." 
          control={
            <select className="text-sm border border-slate-200 rounded px-2 py-1 bg-white">
              <option>1 Hour</option>
              <option>4 Hours</option>
              <option>8 Hours</option>
            </select>
          }
        />
      </SettingGroup>

      <SettingGroup 
        title="AI Automation" 
        description="Configure how Gemini AI assists your team."
        icon={<Zap size={20} className="text-indigo-600" />}
      >
        <SettingRow 
          label="Smart Ticket Summaries" 
          description="Automatically generate ticket summaries for agents." 
          control={<input type="checkbox" defaultChecked />}
        />
        <SettingRow 
          label="Draft Auto-Reply" 
          description="AI drafts initial responses based on KB articles." 
          control={<input type="checkbox" />}
        />
      </SettingGroup>
    </div>
  );
}

const Zap = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
);
