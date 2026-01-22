import React from 'react';
import { BookOpen, UserCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Organized Notes',
    description: 'Structure your learning with subject-wise categorized notes easy to navigate.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: 'Expert Verified',
    description: 'Content reviewed by professors and top scorers to ensure accuracy.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Quick Access',
    description: 'Fast search and filtering to find exactly what you need in seconds.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Anywhere Access',
    description: 'Study on the go with our fully responsive design for all devices.',
    color: 'bg-purple-100 text-purple-600',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary-600 tracking-wide uppercase">Why Choose Note Hub?</h2>
          <h3 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Everything you need to excel</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
