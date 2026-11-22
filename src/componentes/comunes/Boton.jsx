import { Loader2 } from 'lucide-react';

export const Boton = ({ children, onClick, tipo = 'primary', className = '', disabled = false }) => {
  const estilos = {
    primary: 'bg-repara-600 hover:bg-repara-700 text-white shadow-md shadow-repara-500/20',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-800',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-500/20',
    success: 'bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-500/20',
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      // 🔥 py-3.5 da la altura perfecta para el dedo. active:scale-95 da el efecto de presión.
      className={`px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 active:scale-95 flex items-center justify-center gap-2
        ${estilos[tipo]} 
        ${disabled ? 'opacity-60 cursor-not-allowed transform-none' : ''} 
        ${className}`}
    >
      {disabled && <Loader2 size={18} className="animate-spin" />}
      {children}
    </button>
  );
};