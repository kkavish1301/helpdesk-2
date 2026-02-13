import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Navigate, 
  useLocation,
  Link
} from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ticket as TicketIcon, 
  Users, 
  BookOpen, 
  Settings, 
  Bell, 
  LogOut, 
  Search,
  Plus,
  BarChart3,
  HelpCircle
} from 'lucide-react';

import { User, UserRole, Ticket, TicketStatus, TicketPriority } from './types';
import { authService } from './authService';
import Dashboard from './views/Dashboard';
import TicketList from './views/TicketList';
import TicketDetail from './views/TicketDetail';
import UserManagement from './views/UserManagement';
import KnowledgeBase from './views/KnowledgeBase';
import SettingsView from './views/SettingsView';
import Reports from './views/Reports';
import AuthView from './views/AuthView';

// --- Context & State ---

interface AppContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string, role: UserRole) => Promise<void>;
  logout: () => void;
  tickets: Ticket[];
  updateTicket: (ticket: Ticket) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

// --- Protected Route Component ---

// Fix: Added optional modifier to children to resolve TypeScript error where it was missing in the prop type definition during JSX usage
const ProtectedRoute = ({ children, roles }: { children?: React.ReactNode, roles?: UserRole[] }) => {
  const { user, isLoading } = useAppContext();
  const location = useLocation();

  if (isLoading) return <div className="flex h-screen items-center justify-center bg-slate-50"><div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!user) return <Navigate to="/auth" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;

  return <>{children}</>;
};

// --- Layout Components ---

const Sidebar = () => {
  const { user, logout } = useAppContext();
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/', roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.AGENT, UserRole.SUPER_ADMIN] },
    { label: 'Tickets', icon: <TicketIcon size={20} />, path: '/tickets', roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.AGENT, UserRole.CUSTOMER, UserRole.SUPER_ADMIN] },
    { label: 'Users', icon: <Users size={20} />, path: '/users', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
    { label: 'Knowledge Base', icon: <BookOpen size={20} />, path: '/kb', roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.AGENT, UserRole.CUSTOMER, UserRole.SUPER_ADMIN] },
    { label: 'Reports', icon: <BarChart3 size={20} />, path: '/reports', roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.SUPER_ADMIN] },
    { label: 'Settings', icon: <Settings size={20} />, path: '/settings', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
  ];

  const filteredNav = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-indigo-100">
          <HelpCircle size={24} />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-800">OmniDesk</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
        {filteredNav.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
              location.pathname === item.path 
                ? 'bg-indigo-50 text-indigo-700 font-medium' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
            }`}
          >
            <span className={`${location.pathname === item.path ? 'text-indigo-600' : 'text-slate-400 group-hover:text-indigo-500'}`}>
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 mb-2">
          <img src={user?.avatar} alt="User" className="w-9 h-9 rounded-full border border-slate-200" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{user?.role.replace('_', ' ').toLowerCase()}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40 ml-64">
      <div className="flex items-center gap-4 bg-slate-100 px-3 py-1.5 rounded-lg w-96">
        <Search size={18} className="text-slate-400" />
        <input 
          type="text" 
          placeholder="Search tickets, articles, users..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-700 placeholder:text-slate-400"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-px bg-slate-200"></div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all shadow-sm shadow-indigo-200">
          <Plus size={18} />
          New Ticket
        </button>
      </div>
    </header>
  );
};

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <Header />
      <main className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [user, setUser] = useState<User | null>(authService.getCurrentUser());
  const [isLoading, setIsLoading] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await authService.login(email, pass);
      setUser(res.user);
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, pass: string, role: UserRole) => {
    setIsLoading(true);
    try {
      const res = await authService.register(name, email, pass, role);
      setUser(res.user);
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateTicket = (ticket: Ticket) => setTickets(prev => prev.map(t => t.id === ticket.id ? ticket : t));

  return (
    <AppContext.Provider value={{ user, isLoading, login, register, logout, tickets, updateTicket }}>
      <Router>
        <Routes>
          <Route path="/auth" element={user ? <Navigate to="/" /> : <AuthView />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <MainLayout><Dashboard /></MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/tickets" element={
            <ProtectedRoute>
              <MainLayout><TicketList /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/tickets/:id" element={
            <ProtectedRoute>
              <MainLayout><TicketDetail /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/users" element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
              <MainLayout><UserManagement /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/kb" element={
            <ProtectedRoute>
              <MainLayout><KnowledgeBase /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/reports" element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.SUPER_ADMIN]}>
              <MainLayout><Reports /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/settings" element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.SUPER_ADMIN]}>
              <MainLayout><SettingsView /></MainLayout>
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
}