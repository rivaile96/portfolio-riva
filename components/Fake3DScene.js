'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Fake3DScene.module.css';
import { ChevronDown } from 'lucide-react';

export default function Fake3DScene() {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const hotspots = [
    { id: 'monitor', label: 'IoT Dashboard', top: '35%', left: '28%', desc: 'G-Track Realtime System' },
    { id: 'code', label: 'Backend Logic', top: '30%', left: '65%', desc: 'Laravel 12 & AI Core' },
    { id: 'tools', label: 'Hardware Integration', top: '70%', left: '20%', desc: 'RFID & Device Config' },
  ];

  return (
    <div className={styles.sceneContainer}>
      <div className={styles.imageWrapper}>
        <img src="/images/hero-workspace.jpg" alt="Workspace" className={styles.sceneImage} />
        <div className={styles.vignette}></div>
      </div>

      {hotspots.map((spot) => (
        <div
          key={spot.id}
          className={styles.hotspotArea}
          style={{ top: spot.top, left: spot.left }}
          onMouseEnter={() => setActiveTooltip(spot.id)}
          onMouseLeave={() => setActiveTooltip(null)}
          onClick={() => setActiveTooltip(activeTooltip === spot.id ? null : spot.id)}
        >
          <div className={styles.pulsePoint}>
            <div className={styles.dot}></div>
            <div className={styles.ring}></div>
          </div>
          <AnimatePresence>
            {activeTooltip === spot.id && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className={styles.tooltipCard}
              >
                <div className={styles.tooltipHeader}>{spot.label}</div>
                <div className={styles.tooltipBody}>{spot.desc}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* Indikator Scroll Sederhana */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center z-30">
        <p className="text-gray-400 text-xs tracking-[0.2em] mb-2 uppercase">Scroll to Profile</p>
        <ChevronDown className="animate-bounce text-cyan-400 mx-auto" />
      </div>
    </div>
  );
}