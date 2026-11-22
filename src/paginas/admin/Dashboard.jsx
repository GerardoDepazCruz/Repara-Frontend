import { useState, useEffect } from 'react';
import api from '../../servicios/api';
import { Users, Wrench, DollarSign, Activity } from 'lucide-react';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export const Dashboard = () => {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setDatos(res.data.datos);
      } catch (error) {
        toast.error('Error al cargar dashboard');
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  if (cargando || !datos) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-repara-600"></div></div>;

  const tarjetas = [
    { titulo: 'Total Usuarios', valor: datos.totalUsuarios, icon: Users, bg: 'bg-blue-50', color: 'text-blue-600' },
    { titulo: 'Técnicos Activos', valor: datos.totalTecnicos, icon: Wrench, bg: 'bg-green-50', color: 'text-green-600' },
    { titulo: 'Balance Total', valor: `S/ ${datos.balanceTotal?.toFixed(2) || '0.00'}`, icon: DollarSign, bg: 'bg-yellow-50', color: 'text-yellow-600' },
    { titulo: 'Solicitudes Pendientes', valor: datos.solicitudesPendientes, icon: Activity, bg: 'bg-purple-50', color: 'text-purple-600' },
  ];

  const dataOperativa = [
    { name: 'Clientes', cantidad: datos.totalClientes || 0 },
    { name: 'Técnicos', cantidad: datos.totalTecnicos || 0 },
    { name: 'Pendientes', cantidad: datos.solicitudesPendientes || 0 },
    { name: 'Completadas', cantidad: datos.solicitudesCompletadas || 0 },
  ];

  const dataUsuarios = [
    { name: 'Clientes', value: datos.totalClientes || 0 },
    { name: 'Técnicos', value: datos.totalTecnicos || 0 },
  ];
  const COLORS = ['#3b82f6', '#22c55e']; 

  const dataFinanzas = [
    { name: 'Ingresos Brutos', monto: datos.balanceTotal || 0 },
    { name: 'Ganancia Neta', monto: datos.gananciasNetas || 0 },
  ];

  return (
    <div className="py-4 px-2 md:py-6 md:px-0 animate-fade-in max-w-7xl mx-auto">
      <h1 className="text-2xl font-black text-gray-800 mb-6 px-2 tracking-tight">Dashboard de Control</h1>
      
      {/* TARJETAS DE MÉTRICAS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 px-2">
        {tarjetas.map((t, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <div className={`w-10 h-10 ${t.bg} ${t.color} rounded-xl flex items-center justify-center mb-3`}>
              <t.icon size={20} />
            </div>
            <p className="text-xs text-gray-500 font-bold mb-1">{t.titulo}</p>
            <p className="text-lg md:text-xl font-black text-gray-800 truncate">{t.valor}</p>
          </div>
        ))}
      </div>

      {/* CONTENEDOR DE GRÁFICOS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 px-2">
        
        {/* Gráfico 1: Barras */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-base font-bold text-gray-800 mb-4">Resumen Operativo</h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataOperativa} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="cantidad" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 2: Pastel */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-base font-bold text-gray-800 mb-4">Distribución de Usuarios</h2>
          <div className="h-56 w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dataUsuarios} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {dataUsuarios.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico 3: Finanzas */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 lg:col-span-2">
          <h2 className="text-base font-bold text-gray-800 mb-4">Ingresos vs Ganancias (S/)</h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={dataFinanzas} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: '#6b7280' }} width={90} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="monto" fill="#eab308" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};