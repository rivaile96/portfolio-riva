'use client';
import { personalInfo } from '@/app/data';
import Magnet from './Magnet';
import { Mail, Linkedin, Github, MessageSquare } from 'lucide-react';

export default function Contact() {
  // Safety check untuk phone number biar gak error "replace of undefined"
  // Kalau data phone ada, kita bersihkan karakter non-angka. Kalau gak ada, pakai "#"
  const whatsappLink = personalInfo.phone 
    ? `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}` 
    : "#";

  const socialLinks = [
    { 
      icon: <Mail size={28} />, 
      label: "Email", 
      link: `mailto:${personalInfo.email}`, 
      color: "hover:text-red-400 hover:border-red-500/50 hover:shadow-red-500/20" 
    },
    { 
      icon: <Linkedin size={28} />, 
      label: "LinkedIn", 
      link: personalInfo.linkedin, 
      color: "hover:text-blue-400 hover:border-blue-500/50 hover:shadow-blue-500/20" 
    },
    { 
      icon: <Github size={28} />, 
      label: "GitHub", 
      link: personalInfo.github, 
      color: "hover:text-gray-400 hover:border-gray-500/50 hover:shadow-gray-500/20" 
    },
    { 
      icon: <MessageSquare size={28} />, 
      label: "WhatsApp", 
      link: whatsappLink, 
      color: "hover:text-green-400 hover:border-green-500/50 hover:shadow-green-500/20" 
    }
  ];

  return (
    <section className="py-32 px-6 text-center border-t border-white/5 bg-[#030014]" id="contact">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Let's Work <span className="text-purple-500">Together</span>
        </h2>
        <p className="text-gray-400 mb-16 max-w-lg mx-auto text-lg leading-relaxed">
          Tertarik kolaborasi atau butuh solusi integrasi hardware & software? 
          Hubungi saya lewat channel di bawah ini.
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {socialLinks.map((social, idx) => (
            <Magnet key={idx} magnetStrength={5} padding={100}>
              <a 
                href={social.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex flex-col items-center justify-center w-36 h-36 bg-[#0a0a12] border border-white/10 rounded-2xl transition-all duration-300 group shadow-lg ${social.color}`}
              >
                <div className="text-white/70 group-hover:scale-125 transition-transform duration-300 ease-out">
                  {social.icon}
                </div>
                <span className="mt-4 text-sm font-medium text-gray-500 group-hover:text-white transition-colors">
                  {social.label}
                </span>
              </a>
            </Magnet>
          ))}
        </div>
        
        <div className="mt-20 p-6 rounded-2xl bg-white/5 border border-white/10 inline-block backdrop-blur-sm">
            <p className="text-sm text-gray-400 font-mono">
                Available for remote work & freelance projects
            </p>
        </div>
      </div>
    </section>
  );
}