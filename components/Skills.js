'use client';
import { skills } from '@/app/data';
import { Code, Cpu, ShieldAlert, Server } from 'lucide-react'; // Import Icon

export default function Skills() {
  
  // Mapping warna & icon biar beda-beda tiap kategori
  const getCategoryStyle = (category) => {
    if (category.includes("Web")) return { color: "text-cyan-400", border: "group-hover:border-cyan-500/50", icon: <Code /> };
    if (category.includes("AutoID")) return { color: "text-orange-400", border: "group-hover:border-orange-500/50", icon: <Cpu /> };
    if (category.includes("Security")) return { color: "text-red-400", border: "group-hover:border-red-500/50", icon: <ShieldAlert /> };
    return { color: "text-green-400", border: "group-hover:border-green-500/50", icon: <Server /> };
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Technical <span className="text-purple-500">Arsenal</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Kombinasi skill Software, Hardware, Security, dan Infrastruktur.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((group, idx) => {
          const style = getCategoryStyle(group.category);
          
          return (
            <div 
              key={idx} 
              className={`group bg-[#0a0a12] border border-white/5 rounded-2xl p-6 ${style.border} transition-all duration-300 hover:-translate-y-1 relative overflow-hidden`}
            >
              {/* Efek Glow Halus di Background */}
              <div className={`absolute top-0 right-0 w-20 h-20 opacity-10 blur-2xl rounded-full -mr-10 -mt-10 transition-all ${style.color.replace('text', 'bg')}`}></div>

              {/* Header Kategori */}
              <div className={`flex items-center gap-3 mb-6 pb-2 border-b border-white/5 ${style.color}`}>
                {style.icon}
                <h3 className="text-lg font-bold">
                  {group.category}
                </h3>
              </div>
              
              {/* List Skill */}
              <ul className="space-y-3 relative z-10">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-start text-gray-300 text-sm font-medium hover:text-white transition-colors">
                    <span className={`w-1.5 h-1.5 rounded-full mr-3 mt-1.5 ${style.color.replace('text', 'bg')} shadow-sm`}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}