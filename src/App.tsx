import  { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Features from './components/home/Features';
import About from './components/home/About';
import NoteCard from './components/notes/NoteCard';
import { notes } from './data/mockData';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = notes.filter(note => {
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.subject.toLowerCase().includes(query) ||
      note.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero searchQuery={searchQuery} onSearch={setSearchQuery} />
        <Features />
        <About />

        {/* Recent Notes Section */}
        <section id="notes" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">
                  {searchQuery ? `Search Results for "${searchQuery}"` : 'Recent Notes'}
                </h2>
                <p className="mt-2 text-slate-600">
                  {searchQuery ? `Found ${filteredNotes.length} notes matching your query.` : 'Latest study materials added by top contributors.'}
                </p>
              </div>
              <a href="#" className="hidden sm:block text-primary-600 font-medium hover:text-primary-700 hover:underline">
                View all notes &rarr;
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))
              ) : (
                <div className="col-span-full text-center py-10 text-slate-500">
                  No notes found matching your search. Try different keywords.
                </div>
              )}
            </div>

            <div className="mt-10 sm:hidden text-center">
              <a href="#" className="text-primary-600 font-medium hover:text-primary-700 hover:underline">
                View all notes &rarr;
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
