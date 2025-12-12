'use client';
import { skills } from '@/app/data';

export default function Skills() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Technical <span className="text-purple-500">Arsenal</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Kombinasi skill software dan pemahaman hardware yang mendalam.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((group, idx) => (
          <div 
            key={idx} 
            className="group bg-[#0a0a12] border border-white/5 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
          >
            {/* Efek Glow Halus */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-2xl rounded-full -mr-10 -mt-10 transition-all group-hover:bg-purple-500/20"></div>

            <h3 className="text-lg font-bold text-cyan-400 mb-6 pb-2 border-b border-white/5 flex items-center gap-2">
              {group.category}
            </h3>
            
            <ul className="space-y-3 relative z-10">
              {group.items.map((item, i) => (
                <li key={i} className="flex items-center text-gray-300 text-sm font-medium">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 shadow-[0_0_8px_#a855f7]"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}