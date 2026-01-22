import React from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  searchQuery?: string;
  onSearch?: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ searchQuery = "", onSearch }) => {
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-16 pb-32">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-12 md:mt-20"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6 border border-primary-100">
            <span className="w-2 h-2 rounded-full bg-primary-500"></span>
            Version 2.0 Now Available
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight leading-loose">
            Master Your Studies with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">Note Hub</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Access organized, high-quality notes for every subject. The centralized platform devised to help you learn faster and score better.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 w-full max-w-xl mx-auto"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-white rounded-lg shadow-xl p-2">
              <Search className="h-6 w-6 text-slate-400 ml-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch?.(e.target.value)}
                placeholder="Search for subjects, topics, or notes..."
                className="w-full px-4 py-3 text-slate-700 bg-transparent focus:outline-none placeholder-slate-400 text-lg"
              />
              <button className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-md font-medium hover:bg-slate-800 transition-colors">
                Search
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-slate-500">
            <span>Popular:</span>
            <a href="#" className="text-primary-600 hover:underline">Data Structures</a>
            <span>•</span>
            <a href="#" className="text-primary-600 hover:underline">Operating Systems</a>
            <span>•</span>
            <a href="#" className="text-primary-600 hover:underline">Calculus</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#notes"
            className="px-8 py-3.5 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 justify-center"
          >
            Explore Notes <ArrowRight size={18} />
          </a>
          <a
            href="#features"
            className="px-8 py-3.5 rounded-full bg-white text-slate-700 font-medium hover:bg-slate-50 transition-all shadow-md hover:shadow-lg border border-slate-200 flex items-center justify-center"
          >
            View Syllabus
          </a>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;
