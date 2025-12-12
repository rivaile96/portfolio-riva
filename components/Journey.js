// components/Journey.js
'use client';
import { experience } from '@/app/data';

export default function Journey() {
  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Professional <span className="text-purple-500">Journey</span>
        </h2>
        <p className="text-gray-400">Jejak karir dan pengalaman profesional di industri IT.</p>
      </div>

      <div className="space-y-12">
        {experience.map((exp, idx) => (
          <div 
            key={idx} 
            className="relative pl-8 md:pl-10 border-l-2 border-white/10 hover:border-purple-500 transition-colors duration-300 group"
          >
            {/* Dot Indicator */}
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#0a0a12] border-2 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)] group-hover:scale-125 transition-transform duration-300"></div>
            
            {/* Period Badge */}
            <span className="inline-block text-xs font-mono text-cyan-400 bg-cyan-900/20 border border-cyan-500/20 px-3 py-1 rounded mb-3">
              {exp.date}
            </span>

            {/* Title & Company */}
            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
              {exp.title}
            </h3>
            <p className="text-purple-300 font-medium mb-4 text-sm md:text-base">
              {exp.company}
            </p>

            {/* Description Points */}
            <ul className="space-y-3">
              {exp.points.map((point, pIdx) => (
                <li key={pIdx} className="flex items-start text-gray-400 text-sm md:text-base leading-relaxed hover:text-gray-200 transition-colors">
                  <span className="mr-3 mt-1.5 min-w-[6px] h-[6px] bg-white/20 rounded-full group-hover:bg-cyan-400 transition-colors"></span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}