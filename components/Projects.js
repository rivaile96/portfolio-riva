'use client';
import { useState } from 'react';
import { projects } from '@/app/data';
import NeonBorderCard from './NeonBorderCard';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Layers, Workflow, Cpu } from 'lucide-react';
import Image from 'next/image';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Featured <span className="text-purple-500">Projects</span>
        </h2>
        <p className="text-gray-400">Integrated Hardware & Software Solutions (Click card for details)</p>
      </div>

      {/* Grid Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="h-full cursor-pointer group" onClick={() => setSelectedProject(project)}>
            <NeonBorderCard>
              <div className="p-8 h-full flex flex-col justify-between bg-opacity-90 bg-[#0a0a12] transition-colors group-hover:bg-[#0f0f1a]">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono text-cyan-400 border border-cyan-400/30 px-2 py-1 rounded inline-block">
                        {project.category}
                    </span>
                    <ChevronRight className="text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, tIdx) => (
                    <span key={tIdx} className="text-xs text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </NeonBorderCard>
          </div>
        ))}
      </div>

      {/* --- MODAL POPUP (THE BIG DETAIL) --- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6">
            
            {/* Backdrop Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-4xl bg-[#0a0a12] border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Sticky Header Modal */}
              <div className="p-6 border-b border-white/10 flex justify-between items-start bg-[#0a0a12]/95 backdrop-blur z-10 sticky top-0">
                <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{selectedProject.title}</h3>
                    <p className="text-cyan-400 text-sm font-mono">{selectedProject.category}</p>
                </div>
                <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-2 bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                >
                    <X size={24} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar space-y-8">
                
                {/* 1. Problem & Solution */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-red-900/10 border border-red-500/20 p-5 rounded-xl">
                        <h4 className="text-red-400 font-bold mb-2 text-sm uppercase tracking-wider">The Problem</h4>
                        <p className="text-gray-300 text-sm leading-relaxed">{selectedProject.detail.problem}</p>
                    </div>
                    <div className="bg-green-900/10 border border-green-500/20 p-5 rounded-xl">
                        <h4 className="text-green-400 font-bold mb-2 text-sm uppercase tracking-wider">The Solution</h4>
                        <p className="text-gray-300 text-sm leading-relaxed">{selectedProject.detail.solution}</p>
                    </div>
                </div>

                {/* 2. System Architecture / Flow */}
                <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Workflow className="text-purple-500" size={20} /> System Flow
                    </h4>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-gray-300 font-mono text-sm">
                        {selectedProject.detail.flow}
                    </div>
                </div>

                {/* 3. Key Features */}
                <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Layers className="text-cyan-500" size={20} /> Key Features
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                        {selectedProject.detail.features.map((feat, i) => (
                            <li key={i} className="flex items-start text-gray-400 text-sm bg-[#05050a] p-3 rounded-lg border border-white/5">
                                <span className="text-purple-500 mr-2">•</span> {feat}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 4. Tech Stack Detail */}
                <div>
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                        <Cpu className="text-orange-500" size={20} /> Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t, i) => (
                            <span key={i} className="px-4 py-2 bg-white/5 rounded-lg text-sm text-gray-300 border border-white/10">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                {/* 5. Dashboard Gallery (Placeholder) */}
                <div>
                    <h4 className="text-white font-bold mb-4">Project Preview</h4>
                    <div className="grid gap-4">
                        {selectedProject.detail.images.map((img, i) => (
                            <div key={i} className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-lg">
                                {/* Placeholder Image: Ganti dengan screenshot asli nanti */}
                                <Image 
                                    src={img} 
                                    alt={`Screenshot ${i}`} 
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}