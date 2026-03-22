import React from 'react';
import { User, Mail, MapPin, Camera, Save } from 'lucide-react';

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 italic underline decoration-blue-500">
        Profilul Meu
      </h2>

      {/* Grid Principal: Stânga (Avatar) | Dreapta (Formular) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* COLOANA STÂNGA: Fotografia de profil */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <div className="relative group">
            <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 overflow-hidden border-4 border-white shadow-md">
              <User size={64} />
            </div>
            <button className="absolute bottom-4 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:scale-110 transition">
              <Camera size={16} />
            </button>
          </div>
          <h3 className="font-bold text-lg text-slate-800">Utilizator Mall</h3>
          <p className="text-sm text-slate-500 font-medium">Client Fidel</p>
        </div>

        {/* COLOANA DREAPTĂ: Formularul de editare */}
        <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nume</label>
                <input type="text" defaultValue="Popescu" className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Prenume</label>
                <input type="text" defaultValue="Ion" className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 font-flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <input type="email" defaultValue="ion.popescu@exemplu.com" className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-500 cursor-not-allowed" disabled />
              <p className="text-[10px] text-slate-400 mt-1 italic">* Email-ul nu poate fi schimbat momentan.</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <MapPin size={16} /> Adresă Livrare
              </label>
              <textarea rows="3" defaultValue="Strada Victoriei, Nr. 10, București" className="w-full p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>

            <button type="button" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              <Save size={20} /> Salvează Modificările
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;