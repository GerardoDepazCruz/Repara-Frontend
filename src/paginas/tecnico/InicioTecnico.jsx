import { useState, useEffect } from 'react';
import { useAutenticacion } from '../../contextos/AutenticacionContexto';
import api from '../../servicios/api';
import toast from 'react-hot-toast';
import { MapPin, CheckCircle, Wrench, ShieldCheck } from 'lucide-react';

export const InicioTecnico = () => {
  const { usuario } = useAutenticacion();
  const [disponible, setDisponible] = useState(false);
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const resPerfil = await api.get('/tecnicos/perfil');
        const estaDisponible = resPerfil.data.datos.disponible;
        setDisponible(estaDisponible);
        
        if (estaDisponible) {
            cargarSolicitudes();
        }
      } catch (error) {
        console.error("Error al cargar perfil", error);
      } finally {
        setCargando(false);
      }
    };
    cargarDatos();
  }, []);

  const cargarSolicitudes = async () => {
    try {
      const resSolicitudes = await api.get('/solicitudes/pendientes'); 
      setSolicitudes(resSolicitudes.data.datos || []);
    } catch (error) {
      console.error("Error al cargar solicitudes", error);
    }
  };

  const toggleDisponibilidad = async () => {
    const nuevoEstado = !disponible;
    setDisponible(nuevoEstado);

    try {
      await api.put(`/tecnicos/disponibilidad?disponible=${nuevoEstado}`);
      toast.success(nuevoEstado ? 'Ahora estás disponible' : 'Ya no recibirás solicitudes');
      
      if (nuevoEstado) {
        cargarSolicitudes();
      } else {
        setSolicitudes([]);
      }
    } catch (error) {
      setDisponible(!nuevoEstado);
      toast.error('Error al cambiar disponibilidad');
    }
  };

  const aceptarSolicitud = async (idSolicitud) => {
    try {
      await api.post(`/solicitudes/${idSolicitud}/aceptar`);
      toast.success('Solicitud aceptada');
      cargarSolicitudes();
    } catch (error) {
      toast.error('Error al aceptar');
    }
  };

  if (cargando) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-repara-600"></div></div>;

  return (
    <div className="max-w-md mx-auto py-4 px-2 md:py-6 md:px-4 animate-fade-in">
      
      {/* TARJETA DE DISPONIBILIDAD (ESTILO PREMIUM) */}
      <div className={`p-5 rounded-3xl border transition-all duration-300 flex items-center justify-between mb-8 shadow-sm ${disponible ? 'bg-green-50 border-green-100' : 'bg-white border-gray-100'}`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${disponible ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 className={`font-black text-lg transition-colors ${disponible ? 'text-green-900' : 'text-gray-800'}`}>
              {disponible ? 'Estás Disponible' : 'No Disponible'}
            </h2>
            <p className={`text-xs mt-0.5 font-medium ${disponible ? 'text-green-600' : 'text-gray-500'}`}>
              {disponible ? 'Recibiendo solicitudes cercanas' : 'No recibirás solicitudes'}
            </p>
          </div>
        </div>
        
        {/* SWITCH MEJORADO */}
        <button 
          onClick={toggleDisponibilidad}
          className={`w-16 h-9 flex items-center rounded-full p-1 transition-colors duration-300 shadow-inner ${disponible ? 'bg-green-500' : 'bg-gray-300'}`}
        >
          <div className={`bg-white w-7 h-7 rounded-full shadow-md transform transition-transform duration-300 ${disponible ? 'translate-x-7' : 'translate-x-0'}`}></div>
        </button>
      </div>

      {/* LISTA DE SOLICITUDES */}
      <div className="flex items-center gap-2 mb-4 px-2">
        <Wrench size={20} className="text-repara-600" />
        <h2 className="text-xl font-black text-gray-800 tracking-tight">Solicitudes Cercanas</h2>
      </div>
      
      {!disponible ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wrench size={32} className="text-gray-300" />
          </div>
          <p className="text-gray-800 font-bold text-lg">Estás desconectado</p>
          <p className="text-sm text-gray-500 mt-1 max-w-[200px] mx-auto">Activa tu disponibilidad para empezar a recibir trabajos.</p>
        </div>
      ) : solicitudes.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 font-medium">No hay solicitudes pendientes por ahora.</p>
            <p className="text-xs text-gray-400 mt-1">Te avisaremos cuando haya una nueva.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {solicitudes.map(sol => (
            <div key={sol.idSolicitud} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-start gap-2">
                  <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg mt-0.5">
                    <MapPin size={16}/>
                  </div>
                  <div>
                    <p className="text-sm text-gray-800 font-bold">{sol.direccionServicio}</p>
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-yellow-700 bg-yellow-100 px-2.5 py-1 rounded-lg border border-yellow-200">Prioridad</span>
              </div>
              <p className="text-sm text-gray-600 mb-5 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 leading-relaxed">{sol.descripcionProblema}</p>
              
              <button 
                onClick={() => aceptarSolicitud(sol.idSolicitud)}
                className="w-full bg-green-600 text-white py-3.5 rounded-2xl font-bold text-sm tracking-wide hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md shadow-green-500/20"
              >
                <CheckCircle size={18} /> Aceptar Solicitud
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};