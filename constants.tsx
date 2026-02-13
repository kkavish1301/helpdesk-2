
import React from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  PlayCircle, 
  XCircle,
  ShieldAlert,
  ArrowUpCircle,
  Info
} from 'lucide-react';
import { TicketStatus, TicketPriority } from './types';

export const STATUS_CONFIG: Record<TicketStatus, { label: string, color: string, icon: React.ReactNode }> = {
  [TicketStatus.OPEN]: { label: 'Open', color: 'bg-blue-100 text-blue-700', icon: <AlertCircle className="w-4 h-4" /> },
  [TicketStatus.IN_PROGRESS]: { label: 'In Progress', color: 'bg-yellow-100 text-yellow-700', icon: <PlayCircle className="w-4 h-4" /> },
  [TicketStatus.WAITING_FOR_CUSTOMER]: { label: 'Waiting', color: 'bg-purple-100 text-purple-700', icon: <Clock className="w-4 h-4" /> },
  [TicketStatus.RESOLVED]: { label: 'Resolved', color: 'bg-emerald-100 text-emerald-700', icon: <CheckCircle2 className="w-4 h-4" /> },
  [TicketStatus.CLOSED]: { label: 'Closed', color: 'bg-slate-200 text-slate-700', icon: <XCircle className="w-4 h-4" /> },
};

export const PRIORITY_CONFIG: Record<TicketPriority, { label: string, color: string, icon: React.ReactNode }> = {
  [TicketPriority.LOW]: { label: 'Low', color: 'bg-slate-100 text-slate-600', icon: <Info className="w-4 h-4" /> },
  [TicketPriority.MEDIUM]: { label: 'Medium', color: 'bg-blue-100 text-blue-600', icon: <ShieldAlert className="w-4 h-4" /> },
  [TicketPriority.HIGH]: { label: 'High', color: 'bg-orange-100 text-orange-600', icon: <ArrowUpCircle className="w-4 h-4" /> },
  [TicketPriority.URGENT]: { label: 'Urgent', color: 'bg-red-100 text-red-600', icon: <AlertCircle className="w-4 h-4" /> },
};

export const DEFAULT_SLAS = [
  { priority: TicketPriority.URGENT, responseTimeLimit: 30, resolutionTimeLimit: 120 },
  { priority: TicketPriority.HIGH, responseTimeLimit: 120, resolutionTimeLimit: 480 },
  { priority: TicketPriority.MEDIUM, responseTimeLimit: 480, resolutionTimeLimit: 1440 },
  { priority: TicketPriority.LOW, responseTimeLimit: 1440, resolutionTimeLimit: 2880 },
];
