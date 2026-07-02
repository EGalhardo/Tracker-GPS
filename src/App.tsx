import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  Map as MapIcon, 
  List, 
  Settings, 
  Bell, 
  User as UserIcon, 
  LayoutDashboard, 
  Car,
  Smartphone,
  ShieldCheck,
  ChevronRight,
  LogOut,
  RefreshCw,
  Database,
  Activity,
  History,
  Power,
  CreditCard,
  ChevronDown
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from './lib/utils';
import { UserRole } from './types';

// Page Imports
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import TrackingMap from './pages/TrackingMap';
import DeviceStatus from './pages/DeviceStatus';
import UserActivation from './pages/UserActivation';
import PlanEditor from './pages/PlanEditor';
import Subscription from './pages/Subscription';
import Loading from './pages/Loading';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import AuditLogs from './pages/AuditLogs';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick: () => void;
  collapsed?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, isActive, onClick, collapsed }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 group text-left cursor-pointer",
      isActive 
        ? "bg-black text-white font-semibold shadow-md shadow-black/10" 
        : "text-gray-500 hover:bg-gray-50 hover:text-black"
    )}
  >
    <Icon size={20} className={cn(isActive ? "text-white" : "text-gray-400 group-hover:text-black")} />
    {!collapsed && <span className="truncate">{label}</span>}
  </button>
);

const AppLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = React.useState<UserRole>('OWNER');
  const [isAppLoading, setIsAppLoading] = React.useState(true);
  const [isAuthenticated, setIsAuthenticated] = React.useState(true);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const profileRef = React.useRef<HTMLDivElement>(null);
  
  const [notification, setNotification] = React.useState<string | null>(null);
  
  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAppLoading(true);
    setIsProfileOpen(false);
    navigate('/login');
  };

  // Close dropdown on click outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Detect role from URL path and persist it
  React.useEffect(() => {
    const path = (location.pathname || '').toLowerCase();
    let detectedRole: UserRole | null = null;
    
    if (path.includes('/admin')) {
      detectedRole = 'ADMIN';
    } else if (path.includes('/veiculo') || path.includes('/device') || path.includes('/tracker')) {
      detectedRole = 'TRACKER';
    } else if (path.includes('/dono') || path.includes('/owner')) {
      detectedRole = 'OWNER';
    } else if (path === '/' && !localStorage.getItem('user_role')) {
      detectedRole = 'OWNER';
    }

    if (detectedRole) {
      setRole(detectedRole);
      localStorage.setItem('user_role', detectedRole);
    } else {
      // If no role in URL, try to load from localStorage
      const savedRole = localStorage.getItem('user_role') as UserRole;
      if (savedRole && savedRole !== role && ['ADMIN', 'OWNER', 'TRACKER'].includes(savedRole)) {
        setRole(savedRole);
      }
    }
  }, [location.pathname, role]);

  // Check auth and initial loading
  React.useEffect(() => {
    // If we are on public routes or not loading, check auth
    if (!isAuthenticated && !['/login', '/signup', '/reset-password'].includes(location.pathname) && !isAppLoading) {
      // We don't necessarily navigate away if we want to show login on the same URL
      // But for /login, /signup, /reset-password specifically, we stay there
    }
  }, [isAuthenticated, location.pathname, navigate, isAppLoading]);

  if (isAppLoading) {
    return <Loading onComplete={() => setIsAppLoading(false)} />;
  }

  // Auth logic: Show login components if not authenticated OR if on specific auth pages
  const isAuthPage = ['/login', '/signup', '/reset-password'].includes(location.pathname);
  
  if (!isAuthenticated || isAuthPage) {
    if (location.pathname === '/signup') {
      return <SignUp onLogin={() => setIsAuthenticated(true)} />;
    }
    if (location.pathname === '/reset-password') {
      return <ResetPassword />;
    }
    // Return login for anything else (including /admin, /dono, /veiculo if not auth)
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  // Nav configuration based on role
  const getNavItems = () => {
    if (role === 'TRACKER') {
      return [
        { icon: Smartphone, label: 'Estado do Nó', path: '/veiculo' },
        { icon: Activity, label: 'Saúde do sist.', path: '/veiculo/saude' },
        { icon: RefreshCw, label: 'Sinc. Manual', path: '/veiculo/sincronizacao' },
        { icon: Database, label: 'Limpar Cache', path: '/veiculo/cache' },
        { icon: UserIcon, label: 'Segurança / Perfil', path: '/profile' },
        { icon: Power, label: 'Desligar', onClick: () => {
          showNotification("Desligando rastreador...");
          setTimeout(handleLogout, 1500);
        }},
      ];
    }
    
    if (role === 'ADMIN') {
      return [
        { icon: LayoutDashboard, label: 'Painel', path: '/' },
        { icon: UserIcon, label: 'Ativação Usuários', path: '/activation' },
        { icon: List, label: 'Gerir Planos', path: '/plans' },
        { icon: ShieldCheck, label: 'Gerir Assinaturas', path: '/subscription' },
        { icon: History, label: 'Audit Log / Seg.', path: '/admin/audit' },
        { icon: MapIcon, label: 'Rastreamento', path: '/tracking' },
        { icon: Car, label: 'Veículos', path: '/vehicles' },
        { icon: UserIcon, label: 'Segurança / Perfil', path: '/profile' },
      ];
    }

    if (role === 'OWNER') {
      return [
        { icon: LayoutDashboard, label: 'Painel', path: '/' },
        { icon: MapIcon, label: 'Rastreamento', path: '/tracking' },
        { icon: Car, label: 'Veículos', path: '/vehicles' },
        { icon: CreditCard, label: 'Minha Assinatura', path: '/subscription' },
        { icon: UserIcon, label: 'Segurança / Perfil', path: '/profile' },
      ];
    }

    // Default fallback (e.g. for unknown roles or generalized items)
    return [
      { icon: LayoutDashboard, label: 'Painel', path: '/' },
      { icon: MapIcon, label: 'Rastreamento', path: '/tracking' },
      { icon: Car, label: 'Veículos', path: '/vehicles' },
      { icon: UserIcon, label: 'Segurança / Perfil', path: '/profile' },
    ];
  };

  return (
    <div className="flex h-screen bg-white text-black font-sans overflow-hidden">
      {/* Sidebar - Consistent for all roles */}
      <aside className="hidden md:flex flex-col w-64 border-r border-gray-200 h-full p-4 shrink-0 overflow-y-auto">
        <div 
          className="flex items-center gap-2 px-2 mb-8 cursor-pointer"
          onClick={() => navigate(role === 'TRACKER' ? '/device' : '/')}
        >
          <div className="h-10 w-auto flex items-center justify-start shrink-0">
            <img 
              src="https://i.postimg.cc/SjCk8njX/Logomarca-Drive-GPS3.png" 
              alt="DriveGPS"
              className="h-full w-auto object-contain"
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-black">
            {role === 'TRACKER' ? 'Tracker Node' : 'DriveGPS'}
          </h1>
        </div>

        <nav className="flex-1 space-y-1">
          {getNavItems().map((item, idx) => (
            <NavItem 
              key={`nav-${idx}`}
              icon={item.icon} 
              label={item.label} 
              isActive={item.path ? isActive(item.path) : false} 
              onClick={() => item.path ? navigate(item.path) : (item as any).onClick?.()} 
            />
          ))}
        </nav>

        <div className="mt-auto border-t border-gray-100 pt-4 space-y-4">
          <NavItem icon={Settings} label="Configurações" onClick={() => showNotification("Configurações do sistema enviadas.")} />
          <NavItem icon={LogOut} label="Sair" onClick={handleLogout} />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#FAFAFA] relative">
        {/* Notification Toast */}
        {notification && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce">
            <Activity size={18} className="text-green-400" />
            <span className="text-sm font-bold tracking-tight">{notification}</span>
          </div>
        )}
        {/* AppBar */}
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="md:hidden h-8 w-auto flex items-center justify-center">
              <img 
                src="https://i.postimg.cc/SjCk8njX/Logomarca-Drive-GPS3.png" 
                alt="DriveGPS"
                className="h-full w-auto object-contain"
              />
            </div>
            <h2 className="text-lg font-bold text-gray-900 hidden md:block">
              {location.pathname === '/' ? (role === 'ADMIN' ? 'Gestão Corporativa' : 'Minha Frota') : 
               location.pathname === '/tracking' ? 'Rastreamento em Tempo Real' : 
               location.pathname === '/vehicles' ? 'Meus Veículos' :
               location.pathname === '/admin' ? 'Administração do Sistema' :
               location.pathname === '/device' ? 'Estado do Rastreador' : 
               location.pathname === '/activation' ? 'Ativação de Usuários' :
               location.pathname === '/profile' ? 'Segurança & Biometria' :
               location.pathname === '/plans' ? 'Gerir Planos' :
               location.pathname === '/subscription' ? (role === 'ADMIN' ? 'Gestão de Assinaturas' : 'Minha Assinatura') : 'DriveGPS'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
             <button className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 ml-1 border-l border-gray-100 pl-3 py-1 group hover:bg-gray-50 rounded-lg p-1 transition-all"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold leading-none capitalize">{(role || '').toLowerCase()}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 group-hover:border-black transition-colors">
                  <UserIcon size={16} />
                </div>
                <ChevronDown size={14} className={cn("text-gray-400 transition-transform duration-200", isProfileOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-[70]"
                  >
                    <div className="px-4 py-2 border-b border-gray-50">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Aceder a</p>
                    </div>
                    <button 
                      onClick={() => { setRole('ADMIN'); localStorage.setItem('user_role', 'ADMIN'); navigate('/'); setIsProfileOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2", role === 'ADMIN' && "bg-blue-50 text-blue-600 font-bold")}
                    >
                      <ShieldCheck size={14} />
                      Modo Admin
                    </button>
                    <button 
                      onClick={() => { setRole('OWNER'); localStorage.setItem('user_role', 'OWNER'); navigate('/'); setIsProfileOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2", role === 'OWNER' && "bg-blue-50 text-blue-600 font-bold")}
                    >
                      <UserIcon size={14} />
                      Modo Dono
                    </button>
                    <button 
                      onClick={() => { setRole('TRACKER'); localStorage.setItem('user_role', 'TRACKER'); navigate('/device'); setIsProfileOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2", role === 'TRACKER' && "bg-blue-50 text-blue-600 font-bold")}
                    >
                      <Smartphone size={14} />
                      Modo Veículo
                    </button>
                    <div className="border-t border-gray-50 mt-1"></div>
                    <button 
                      onClick={() => { navigate('/profile'); setIsProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <UserIcon size={14} />
                      Meu Perfil
                    </button>
                    <button 
                      onClick={() => { showNotification("Configurações abertas."); setIsProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Settings size={14} />
                      Configurações
                    </button>
                    <div className="border-t border-gray-50 mt-1"></div>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Sair
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Central Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            <Routes>
              <Route path="/" element={role === 'ADMIN' ? <AdminDashboard /> : <OwnerDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/audit" element={<AuditLogs />} />
              <Route path="/dono" element={<OwnerDashboard />} />
              <Route path="/owner" element={<OwnerDashboard />} />
              <Route path="/veiculo" element={<DeviceStatus />} />
              <Route path="/tracker" element={<DeviceStatus />} />
              <Route path="/device" element={<DeviceStatus />} />
              <Route path="/veiculo/sincronizacao" element={
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="bg-blue-50 p-4 rounded-full mb-6">
                    <RefreshCw size={48} className="text-blue-600 animate-spin" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Sincronização de Dados</h3>
                  <p className="text-gray-500 max-w-md">O dispositivo está a sincronizar os registos locais com o servidor central. Aguarde um momento.</p>
                  <div className="w-full max-w-sm bg-gray-100 h-2 rounded-full mt-8 overflow-hidden">
                    <div className="bg-blue-600 h-full w-[65%]" />
                  </div>
                </div>
              } />
              <Route path="/veiculo/cache" element={
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="bg-amber-50 p-4 rounded-full mb-6">
                    <Database size={48} className="text-amber-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Gestão de Canais de Cache</h3>
                  <p className="text-gray-500 max-w-md">Limpeza de ficheiros temporários e logs de telemetria antigos para otimização de memória.</p>
                  <button 
                    onClick={() => showNotification("Cache limpo com sucesso!")}
                    className="mt-8 px-6 py-2 bg-black text-white rounded-lg font-bold"
                  >
                    Limpar Agora
                  </button>
                </div>
              } />
              <Route path="/veiculo/saude" element={
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-green-50 p-3 rounded-xl text-green-600">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Diagnóstico do Sistema</h3>
                      <p className="text-sm text-gray-500">Relatório em tempo real da saúde do nó.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: 'CPU', value: '12%', status: 'Normal' },
                      { label: 'Memória', value: '450MB', status: 'Bom' },
                      { label: 'GPS Link', value: 'Ativo', status: 'Normal' },
                      { label: 'SIM Card', value: 'Conectado', status: 'Normal' }
                    ].map((s, i) => (
                      <div key={i} className="p-4 border border-gray-100 rounded-xl flex justify-between items-center">
                        <span className="font-medium text-gray-600">{s.label}</span>
                        <div className="text-right">
                          <p className="font-bold">{s.value}</p>
                          <p className="text-[10px] text-green-500 font-bold uppercase">{s.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              } />
              <Route path="/tracking" element={<TrackingMap />} />
              <Route path="/vehicles" element={<OwnerDashboard />} />
              <Route path="/activation" element={<UserActivation />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/plans" element={<PlanEditor />} />
              <Route path="/subscription" element={<Subscription role={role} />} />
              <Route path="*" element={<div className="flex items-center justify-center h-full text-gray-400">Página em Construção</div>} />
            </Routes>
          </div>
        </main>

        {/* Bottom Navigation - Mobile Only */}
        <nav className="md:hidden h-16 border-t border-gray-200 bg-white flex items-center justify-around shrink-0 pb-safe">
          {getNavItems()
            .filter(item => item.path) // Only show items with paths on mobile nav
            .map((item, idx) => (
            <button 
              key={idx}
              onClick={() => navigate(item.path!)}
              className={cn(
                "flex flex-col items-center gap-1 min-w-[64px]", 
                isActive(item.path!) ? "text-black" : "text-gray-400"
              )}
            >
              <item.icon size={20} className={cn(isActive(item.path!) && "animate-pulse")} />
              <span className="text-[10px] font-bold uppercase tracking-tight">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
