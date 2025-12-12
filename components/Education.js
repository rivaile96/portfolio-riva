// components/Education.js
'use client';
import { education, htbModules, personalInfo } from '@/app/data'; // Import personalInfo juga
import { GraduationCap, BookOpen, CheckCircle, Download } from 'lucide-react';

export default function Education() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Kolom Kiri: Pendidikan Formal (Sama) */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <GraduationCap className="text-purple-500" /> Formal Education
          </h3>
          {/* ... (mapping education sama kayak sebelumnya) ... */}
           <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-[#0a0a12] border border-white/10 p-6 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-bl-full transition-all group-hover:bg-cyan-500/20"></div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full border border-cyan-500/20">
                  {edu.year}
                </span>
                <h4 className="text-xl font-bold text-white mt-4">{edu.school}</h4>
                <p className="text-purple-400 font-medium">{edu.degree}</p>
                <p className="text-gray-400 text-sm mt-2">IPK: {edu.gpa}</p>
                <p className="text-gray-500 text-sm mt-4 leading-relaxed">{edu.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: HTB Transcript (Update Tombol Download) */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <BookOpen className="text-green-500" /> HTB Transcript
            </h3>
            
            {/* TOMBOL DOWNLOAD TRANSCRIPT */}
            <a 
              href={personalInfo.htbFile} 
              download 
              className="text-xs flex items-center gap-2 bg-green-900/30 text-green-400 border border-green-500/30 px-3 py-1.5 rounded-full hover:bg-green-500 hover:text-black transition-all"
            >
              <Download size={14} /> PDF
            </a>
          </div>

          <div className="bg-[#0a0a12] border border-white/10 rounded-xl p-6 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-700"></div>
            
            {/* ... (daftar modul sama kayak sebelumnya) ... */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {htbModules.map((mod, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                  <span>{mod}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Verified Skills</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}