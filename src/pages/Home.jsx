import React, {useState} from 'react';
import { ShoppingBag, ChevronLeft, ChevronRight, Store } from 'lucide-react';

const Home=() => {
    // Date statice pentru Galeria de imagini (cerinta din laborator)
    const images = [
        //date statice pentru galeria de imagini (cerinta din pdf)
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
        "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200",
        "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=1200"
    ];

    const [currentImage, setCurrentImage] = useState(0);

  // Funcții pentru navigarea în galerie
  const nextSlide = () => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      
      {/* 1. SECTIUNEA HERO / GALERIA DE IMAGINI */}
      <div className="relative h-[400px] w-full overflow-hidden bg-black shadow-lg">
        <img 
          src={images[currentImage]} 
          alt="Mall Promo" 
          className="w-full h-full object-cover opacity-80 transition-all duration-700 ease-in-out"
        />
        
        {/* Butoane Navigare Galerie */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full text-white transition">
          <ChevronLeft size={32} />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full text-white transition">
          <ChevronRight size={32} />
        </button>

        <div className="absolute bottom-10 left-10 text-white">
          <h2 className="text-5xl font-black italic tracking-tight">MALL-UL TĂU VIRTUAL</h2>
          <p className="text-xl mt-2 font-light">Toate magazinele preferate, într-un singur loc.</p>
        </div>
      </div>

      {/* 2. SECTIUNEA DE MAGAZINE (Grid Responsive) */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          <Store className="text-blue-600" /> Explorează Magazinele
        </h3>

        {/* Grid-ul care se adaptează la ecrane (Responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Vom simula 4 magazine folosind map */}
          {[1, 2, 3, 4].map((id) => (
            <div key={id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="h-40 bg-gray-200 relative overflow-hidden">
                <img src={`https://picsum.photos/seed/${id+20}/400/300`} alt="Magazin" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">Deschis</div>
              </div>
              <div className="p-5">
                <h4 className="font-bold text-lg text-gray-800 italic">Fashion Store {id}</h4>
                <p className="text-sm text-gray-500 mt-1">Haine, accesorii și încălțăminte de lux.</p>
                <button className="mt-4 w-full bg-slate-800 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition">
                  Vizitează Magazinul
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;