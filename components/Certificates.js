'use client';
import { useState } from 'react';
import { certificates } from '@/app/data';
import { X, ZoomIn } from 'lucide-react';
import Image from 'next/image';

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5 bg-gradient-to-b from-[#030014] to-[#0a0a15]">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Certifications & <span className="text-cyan-400">Awards</span>
        </h2>
        <p className="text-gray-400">Validasi keahlian standar industri internasional.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, idx) => (
          <div 
            key={idx}
            className="group relative cursor-pointer rounded-xl overflow-hidden border border-white/10 bg-[#050505] aspect-[4/3] shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
            onClick={() => setSelectedImage(cert.image)}
          >
            {/* Gambar */}
            <div className="relative w-full h-full">
               <Image 
                src={cert.image} 
                alt={cert.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>

            {/* Overlay Hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center backdrop-blur-[2px]">
              <span className="text-white font-bold text-base mb-2">{cert.title}</span>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono bg-cyan-900/30 px-3 py-1 rounded-full border border-cyan-500/30">
                <ZoomIn size={14} />
                View Certificate
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Zoom */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all">
            <X size={32} />
          </button>
          
          <div className="relative w-full max-w-5xl max-h-[85vh] h-full">
             <Image 
              src={selectedImage} 
              alt="Certificate Full" 
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}