import React from 'react';
import { Clock, User } from 'lucide-react';
import type { Note } from '../../data/mockData';

interface NoteCardProps {
  note: Note;
}

const NoteCard: React.FC<NoteCardProps> = ({ note }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-primary-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img
          src={note.thumbnail}
          alt={note.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 uppercase tracking-wide">
          {note.subject}
        </div>
      </div>

      <div className="p-6">
        <div className="flex gap-2 mb-3">
          {note.tags.map(tag => (
            <span key={tag} className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">#{tag}</span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {note.title}
        </h3>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {note.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <User size={14} />
              {note.author}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              {note.readTime}
            </div>
          </div>

          <button className="px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-primary-600 transition-colors">
            Read Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
