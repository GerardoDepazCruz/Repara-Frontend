import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAutenticacion } from '../../contextos/AutenticacionContexto';
import { Boton } from '../../componentes/comunes/Boton';
import toast from 'react-hot-toast';
import { Wrench, Mail, Lock } from 'lucide-react';

export const Login = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAutenticacion();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    try {
      const usuario = await login(correo, contrasena);
      toast.success(`¡Bienvenido ${usuario.nombres}!`);
      
      if (usuario.rol === 'ADMIN') navigate('/admin');
      else if (usuario.esTecnico) navigate('/seleccionar-modo');
      else navigate('/cliente');
      
    } catch (error) {
      toast.error(error.message || 'Error al iniciar sesión');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-repara-50 to-blue-50 p-5">
      <div className="bg-white p-8 rounded-[2rem] shadow-2xl shadow-blue-900/5 w-full max-w-md animate-fade-in border border-white">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-repara-100 text-repara-600 rounded-3xl mb-5 shadow-inner">
            <Wrench size={40} className="animate-pulse" />
          </div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">RePara</h1>
          <p className="text-gray-500 mt-2 font-medium">Ingresa a tu cuenta para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Correo Electrónico</label>
            <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-repara-500 focus:bg-white focus:border-transparent outline-none transition-all text-sm font-medium"
                placeholder="tucorreo@ejemplo.com"
                />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Contraseña</label>
            <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-repara-500 focus:bg-white focus:border-transparent outline-none transition-all text-sm font-medium"
                placeholder="••••••••"
                />
            </div>
          </div>
          
          <Boton tipo="primary" className="w-full py-4 text-base mt-2" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'Iniciar Sesión'}
          </Boton>
        </form>

        <p className="text-center text-sm text-gray-600 mt-8 font-medium">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-repara-600 font-bold hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
};