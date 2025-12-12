import Fake3DScene from '@/components/Fake3DScene';
import ProfileAndJourney from '@/components/ProfileAndJourney';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#030014]">
        {/* 1. Background & Hero Visual */}
        <Fake3DScene />

        {/* 2. Konten Utama (Profile + Journey) */}
        {/* Margin top minus agar naik sedikit ke area hero */}
        <div className="relative z-10">
          <ProfileAndJourney />
          
          <Projects />
          
          <Skills />
          
          <Education />
          
          <Certificates />
          
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}