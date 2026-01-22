import React, { useState } from 'react';
import { Search, Menu, X, BookOpen } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">Note Hub</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Home</a>
            <a href="#features" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Features</a>
            <a href="#notes" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Notes</a>
            <a href="#about" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">About</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-primary-600 transition-colors bg-slate-100 hover:bg-slate-200 rounded-full">
              <Search size={20} />
            </button>
            <button className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Get Started
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-slate-900 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-slate-100 shadow-lg animate-in slide-in-from-top-5">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Home</a>
            <a href="#features" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Features</a>
            <a href="#notes" className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">Notes</a>
            <button className="w-full mt-4 flex items-center justify-center gap-2 px-3 py-3 bg-primary-600 text-white rounded-lg font-medium">
              <Search size={18} /> Search Notes
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
