import { useState } from 'react';
import { useAutenticacion } from '../../contextos/AutenticacionContexto';
import api from '../../servicios/api';
import { Boton } from '../../componentes/comunes/Boton';
import toast from 'react-hot-toast';
import { Briefcase, FileText, CheckCircle, Upload } from 'lucide-react';

export const PostularTecnico = () => {
  const { usuario } = useAutenticacion();
  const [formData, setFormData] = useState({
    especialidadDeclarada: '', aniosExperiencia: ''
  });
  const [cv, setCv] = useState(null);
  const [certificado, setCertificado] = useState(null);
  const [dni, setDni] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cv || !dni) {
        toast.error('El CV y el DNI son obligatorios');
        return;
    }

    setCargando(true);
    
    const data = new FormData();
    data.append('especialidadDeclarada', formData.especialidadDeclarada);
    data.append('aniosExperiencia', formData.aniosExperiencia);
    data.append('cv', cv);
    data.append('dni', dni);
    if (certificado) data.append('certificado', certificado);

    try {
      await api.post('/postulaciones/crear', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('¡Postulación enviada! Espera la aprobación del administrador.');
      setFormData({ especialidadDeclarada: '', aniosExperiencia: '' });
      setCv(null); setCertificado(null); setDni(null);
      e.target.reset();
    } catch (error) {
      toast.error(error.response?.data?.mensaje || 'Error al postular');
    } finally {
      setCargando(false);
    }
  };

  if (usuario?.esTecnico) {
    return (
      <div className="max-w-2xl mx-auto py-10 px-4 text-center">
        <div className="bg-green-50 border border-green-200 p-10 rounded-3xl shadow-sm">
          <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-green-800 mb-2">¡Ya eres técnico!</h2>
          <p className="text-green-600">Tu postulación ya fue aprobada. Puedes cambiar al modo técnico desde el inicio de sesión.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl mb-4 shadow-sm">
          <Briefcase size={40} />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Postula para ser Técnico</h1>
        <p className="text-gray-500 mt-2">Completa el formulario y sube tus documentos</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Especialidad Principal</label>
          <input type="text" name="especialidadDeclarada" value={formData.especialidadDeclarada} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Ej: Refrigeración, Lavadoras, etc." />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Años de Experiencia</label>
          <input type="number" name="aniosExperiencia" value={formData.aniosExperiencia} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition" />
        </div>
        
        <div className="space-y-4 pt-2">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Upload size={16}/> Subir CV (PDF o Imagen) *</label>
              <input type="file" accept=".pdf,image/*" onChange={(e) => setCv(e.target.files[0])} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Upload size={16}/> Subir Certificados (Opcional)</label>
              <input type="file" accept=".pdf,image/*" onChange={(e) => setCertificado(e.target.files[0])} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><FileText size={16}/> Subir DNI (Foto o PDF) *</label>
              <input type="file" accept=".pdf,image/*" onChange={(e) => setDni(e.target.files[0])} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
        </div>
        <Boton tipo="primary" className="w-full py-4 text-lg rounded-xl shadow-md mt-4" disabled={cargando}>
          {cargando ? 'Enviando...' : 'Enviar Postulación'}
        </Boton>
      </form>
    </div>
  );
};