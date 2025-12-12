'use client';
import { personalInfo, experience } from '@/app/data';
import { FileDown, MapPin, Mail, Linkedin, Github } from 'lucide-react';
import Image from 'next/image';

export default function ProfileAndJourney() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 md:px-6 py-12 -mt-20 z-40">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* --- KOLOM KIRI: PROFIL CARD (Sticky) --- */}
        <div className="lg:col-span-5 xl:col-span-4 order-1">
          <div className="lg:sticky lg:top-8">
            <div className="bg-[#0a0a12]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
              
              {/* Efek Neon Ungu di belakang foto */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/20 blur-[60px] rounded-full -mr-10 -mt-10"></div>

              {/* Foto Profil */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 border-2 border-white/5 shadow-lg">
                {/* Pastikan file foto ada di public/images/profil.png */}
                <Image 
                  src="/images/profil.png" 
                  alt={personalInfo.name}
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Identitas */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{personalInfo.name}</h1>
                <p className="text-purple-400 font-medium mb-4 text-sm md:text-base border-l-2 border-purple-500 pl-3">
                  {personalInfo.role}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {personalInfo.summary}
                </p>
              </div>

              {/* Kontak Info */}
              <div className="space-y-3 mb-8 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <MapPin size={16} className="text-cyan-400" />
                  {personalInfo.location}
                </div>
                <div className="flex items-center gap-3 text-gray-300 text-sm">
                  <Mail size={16} className="text-cyan-400" />
                  <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Tombol-tombol */}
              <div className="flex flex-col gap-3">
                <a 
                  href={personalInfo.cvFile} 
                  download 
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-purple-900/20"
                >
                  <FileDown size={18} /> Download CV
                </a>
                
                <div className="flex gap-3">
                  <a href={personalInfo.linkedin} target="_blank" className="flex-1 flex justify-center items-center py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-cyan-400/50 text-gray-400 hover:text-cyan-400 transition-all">
                    <Linkedin size={20} />
                  </a>
                  <a href={personalInfo.github} target="_blank" className="flex-1 flex justify-center items-center py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-purple-400/50 text-gray-400 hover:text-purple-400 transition-all">
                    <Github size={20} />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* --- KOLOM KANAN: EXPERIENCE JOURNEY --- */}
        <div className="lg:col-span-7 xl:col-span-8 order-2">
          <div className="bg-[#0a0a12]/50 backdrop-blur-md border border-white/5 rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              Professional <span className="text-cyan-400">Journey</span>
            </h2>

            <div className="space-y-10 border-l-2 border-white/10 pl-6 md:pl-10 ml-2">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Dot Indikator */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#030014] border-2 border-cyan-500 shadow-[0_0_10px_#06b6d4] group-hover:scale-125 transition-transform"></div>
                  
                  {/* Konten Experience */}
                  <div className="mb-2">
                    <span className="inline-block text-xs font-mono text-purple-300 bg-purple-900/20 border border-purple-500/20 px-3 py-1 rounded-full mb-2">
                      {exp.date}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-gray-400 font-medium text-sm">{exp.company}</p>
                  </div>

                  {/* List Pekerjaan */}
                  <ul className="space-y-2 mt-4">
                    {exp.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start text-gray-400 text-sm leading-relaxed hover:text-gray-200 transition-colors">
                        <span className="mr-3 mt-1.5 min-w-[5px] h-[5px] bg-white/30 rounded-full group-hover:bg-cyan-400 transition-colors"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}