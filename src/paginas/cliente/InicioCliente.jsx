import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAutenticacion } from '../../contextos/AutenticacionContexto';
import api from '../../servicios/api';
import { Wrench, Plus, Clock, ChevronRight } from 'lucide-react';
import { ESTADOS_SOLICITUD } from '../../utilidades/constantes';
import toast from 'react-hot-toast';

export const InicioCliente = () => {
  const { usuario } = useAutenticacion();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarSolicitudes = async () => {
      try {
        const res = await api.get('/solicitudes/mis-solicitudes');
        setSolicitudes(res.data.datos || []);
      } catch (error) {
        toast.error('Error al cargar solicitudes');
      } finally {
        setCargando(false);
      }
    };
    cargarSolicitudes();
  }, []);

  return (
    <div className="max-w-2xl mx-auto py-4 px-2 md:py-6 md:px-4">
      
      {/* Saludo */}
      <div className="mb-6 px-2">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">¡Hola, {usuario?.nombres}! 👋</h1>
        <p className="text-gray-500 font-medium mt-1">¿Qué vamos a arreglar hoy?</p>
      </div>

      {/* Botón principal (Estilo Tarjeta Premium) */}
      <button
        onClick={() => navigate('/cliente/nueva-solicitud')}
        className="w-full bg-gradient-to-br from-repara-600 to-repara-800 text-white p-6 rounded-[2rem] shadow-xl shadow-repara-600/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between group overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Plus size={28} />
          </div>
          <div className="text-left">
            <h2 className="text-lg font-bold">Solicitar un Técnico</h2>
            <p className="text-blue-100 text-xs mt-0.5 font-medium">Habla con la IA y pide ayuda</p>
          </div>
        </div>
        <Wrench size={40} className="opacity-20 relative z-10" />
      </button>

      {/* Historial reciente */}
      <div className="mt-10">
        <div className="flex justify-between items-center mb-4 px-2">
          <h2 className="text-lg font-black text-gray-800 tracking-tight">Tus Solicitudes</h2>
          <button onClick={() => navigate('/cliente/servicios')} className="text-sm text-repara-600 font-bold hover:text-repara-700 transition flex items-center bg-repara-50 px-3 py-1.5 rounded-full">
            Ver todas <ChevronRight size={16} className="ml-0.5" />
          </button>
        </div>

        {cargando ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-repara-600"></div>
          </div>
        ) : solicitudes.length === 0 ? (
          <div className="bg-white p-10 rounded-[2rem] text-center border border-gray-100 shadow-sm">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-gray-300" />
            </div>
            <p className="text-gray-800 font-bold text-lg">No tienes solicitudes</p>
            <p className="text-sm text-gray-400 mt-1 font-medium">¡Anímate a pedir tu primer servicio!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {solicitudes.slice(0, 3).map((sol) => (
              <div
                key={sol.idSolicitud}
                onClick={() => navigate(`/cliente/solicitud/${sol.idSolicitud}`)}
                className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-repara-200 cursor-pointer transition-all duration-200 active:scale-[0.98] flex justify-between items-center group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-repara-600 group-hover:bg-repara-50 transition-colors">
                    <Wrench size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 line-clamp-1 text-sm">{sol.descripcionProblema}</h3>
                    <p className="text-xs text-gray-500 mt-1 truncate max-w-[150px] md:max-w-xs">{sol.direccionServicio}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-lg">
                    {ESTADOS_SOLICITUD[sol.estado] || sol.estado}
                  </span>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-repara-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};