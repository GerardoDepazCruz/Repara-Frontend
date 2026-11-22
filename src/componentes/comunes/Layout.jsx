import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAutenticacion } from '../../contextos/AutenticacionContexto';
import { Home, Wrench, User, LogOut, Bell, FileText, Briefcase, Award } from 'lucide-react';
import { ModalNotificaciones } from './ModalNotificaciones';

export const Layout = ({ children }) => {
  const { usuario, cerrarSesion, esAdmin, esTecnico } = useAutenticacion();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const esModoTecnico = esTecnico && (location.pathname.startsWith('/tecnico') || location.pathname.startsWith('/chat'));

  const menuCliente = [
    { path: '/cliente', icon: Home, label: 'Inicio' },
    { path: '/cliente/servicios', icon: Wrench, label: 'Servicios' },
    { path: '/cliente/postular', icon: Briefcase, label: 'Postular' },
    { path: '/cliente/perfil', icon: User, label: 'Perfil' },
  ];

  const menuTecnico = [
    { path: '/tecnico', icon: Home, label: 'Inicio' },
    { path: '/tecnico/perfil', icon: User, label: 'Perfil' },
  ];

  const menuAdmin = [
    { path: '/admin', icon: Home, label: 'Inicio' },
    { path: '/admin/usuarios', icon: User, label: 'Usuarios' },
    { path: '/admin/tecnicos', icon: Award, label: 'Técnicos' },
    { path: '/admin/postulaciones', icon: FileText, label: 'Postulaciones' },
    { path: '/admin/notificaciones', icon: Bell, label: 'Notificar' },
  ];

  let menu = menuCliente;
  let nombreModo = 'Cliente';

  if (esAdmin) {
    menu = menuAdmin;
    nombreModo = 'Admin';
  } else if (esModoTecnico) {
    menu = menuTecnico;
    nombreModo = 'Técnico';
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      {usuario && !esAdmin && <ModalNotificaciones />}

      {/* HEADER */}
      <header className="bg-repara-700 text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/20 rounded-lg">
                <Wrench size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tight">RePara</h1>
            {usuario && (
              <span className="ml-2 text-[10px] uppercase tracking-wider font-bold bg-white/20 px-2.5 py-1 rounded-md hidden sm:block">
                Modo {nombreModo}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {usuario && (
              <>
                <span className="text-sm font-medium hidden md:block opacity-90">{usuario.nombres}</span>
                <button onClick={handleLogout} className="flex items-center gap-1.5 bg-repara-800 hover:bg-repara-900 px-3 py-2 rounded-xl transition active:scale-95">
                  <LogOut size={16} /> <span className="text-xs font-bold hidden sm:block">Salir</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL - Con padding inferior para que el nav no lo tape */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 pb-24 md:pb-6 animate-fade-in">
        {children}
      </main>

      {/* NAVEGACIÓN (Móvil: Bottom Nav / PC: Sidebar) */}
      {usuario && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 md:static md:border-none md:bg-transparent">
          <div className="bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] px-2 py-1 flex justify-around md:flex-col md:gap-2 md:fixed md:left-0 md:top-16 md:w-64 md:h-[calc(100vh-4rem)] md:p-4 md:bg-white md:border-r md:border-gray-100 md:shadow-none">
            {menu.map((item) => {
              const activo = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center justify-center gap-1 w-full py-1.5 md:flex-row md:justify-start md:gap-3 md:px-4 md:py-3.5 md:rounded-2xl transition-all duration-200 ${
                    activo 
                      ? 'text-repara-600 md:bg-repara-50' 
                      : 'text-gray-400 hover:text-repara-500 md:hover:bg-gray-50'
                  }`}
                >
                  <div className={`p-1.5 rounded-xl transition-all ${activo ? 'bg-repara-100 md:bg-transparent' : ''}`}>
                      <item.icon size={22} strokeWidth={activo ? 2.5 : 2} />
                  </div>
                  <span className={`text-[10px] md:text-sm ${activo ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};