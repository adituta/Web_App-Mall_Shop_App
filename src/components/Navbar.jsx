import React from 'react';
import { Link } from 'react-router-dom';
import { Store, ShoppingCart, User, Menu } from 'lucide-react'; // Am adăugat Menu pentru mobil

const Navbar = () => {
  return (
    // STRATUL 1: Pozitia si Fundalul
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      
      {/* STRATUL 2: Limitatorul de latime (max-w-7xl centreaza continutul) */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        
        {/* STRATUL 3: Continutul - STÂNGA (Logo) */}
        <div className="flex items-center gap-8">
          <Link to="/home" className="flex items-center gap-2 text-blue-600 font-black italic text-xl">
            <Store size={28} strokeWidth={2.5} />
            <span>MALL VIRTUAL</span>
          </Link>

          {/* Link-uri de navigare (vizibile doar pe Desktop) */}
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <Link to="/home" className="hover:text-blue-600 transition">Acasă</Link>
            <Link to="/admin/products" className="hover:text-blue-600 transition">Gestiune Produse</Link>
            <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
          </div>
        </div>

        {/* STRATUL 3: Continutul - DREAPTA (Actiuni) */}
        <div className="flex items-center gap-4">
          
          {/* Cosul de cumparaturi cu badge (bulina rosie) */}
          <Link to="/cart" className="p-2 hover:bg-gray-100 rounded-full text-gray-600 relative transition">
            <ShoppingCart size={22} />
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
              2
            </span>
          </Link>

          {/* Profil Utilizator */}
          <Link to="/profile" className="p-2 hover:bg-gray-100 rounded-full text-gray-600 transition">
            <User size={22} />
          </Link>

          {/* Buton Meniu Mobil (vizibil doar pe ecrane mici) */}
          <button className="md:hidden p-2 text-gray-600">
            <Menu size={24} />
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;