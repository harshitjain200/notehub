import React from 'react';
import { Users, BookOpen, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">About Note Hub</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Empowering Students Worldwide</h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Note Hub was born from a simple idea: education should be accessible and organized. We believe that every student deserves access to high-quality study materials, regardless of their university or location.
            </p>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Our platform connects top contributors with eager learners, creating a community where knowledge is shared freely and efficiently.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 text-primary-600 font-bold text-2xl">
                  <BookOpen className="w-6 h-6" />
                  <span>5k+</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">Notes Uploaded</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-primary-600 font-bold text-2xl">
                  <Users className="w-6 h-6" />
                  <span>10k+</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">Active Students</p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-primary-600 font-bold text-2xl">
                  <Award className="w-6 h-6" />
                  <span>4.9</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">User Rating</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-200 to-purple-200 rounded-2xl transform rotate-2"></div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
              alt="Students collaborating"
              className="relative rounded-2xl shadow-lg w-full object-cover h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
