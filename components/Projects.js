'use client';
import { projects } from '@/app/data';
import NeonBorderCard from './NeonBorderCard';

export default function Projects() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        Featured <span className="text-purple-500">Projects</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((item, idx) => (
          <NeonBorderCard key={idx}>
            <div className="p-8 h-full flex flex-col">
              <span className="text-xs text-cyan-400 font-mono border border-cyan-400/30 px-2 py-1 rounded w-max mb-4">
                {item.category}
              </span>
              <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.tech.map((t, i) => (
                  <span key={i} className="text-xs text-gray-300 bg-white/5 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </NeonBorderCard>
        ))}
      </div>
    </section>
  );
}