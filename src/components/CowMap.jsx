import React from 'react';
import { motion } from 'framer-motion';

const CowMap = ({ onSelectPart, selectedPartId }) => {
    // Anatomically approximate paths for a realistic cow butcher chart
    // Viewbox: 0 0 800 500
    const parts = [
        {
            id: 'tan',
            name: 'Tongue',
            // Head/Tongue area
            d: 'M60,180 Q50,170 60,160 Q80,150 100,155 L110,180 Q90,190 60,180 Z',
        },
        {
            id: 'misuji',
            name: 'Misuji',
            // Shoulder blade area
            d: 'M180,160 Q220,150 240,160 L230,240 Q190,230 170,200 Z',
        },
        {
            id: 'rousu',
            name: 'Loin',
            // Shoulder/Upper Back
            d: 'M240,160 L350,155 L360,220 L230,240 Z',
        },
        {
            id: 'sirloin',
            name: 'Sirloin',
            // Middle/Lower Back
            d: 'M350,155 L480,150 L490,230 L360,220 Z',
        },
        {
            id: 'hire',
            name: 'Tenderloin',
            // Narrow strip below Sirloin (represented visually)
            d: 'M370,230 L470,235 L460,255 L380,250 Z',
        },
        {
            id: 'ichibo',
            name: 'Ichibo',
            // Rump/Buttocks
            d: 'M480,150 Q550,155 580,190 Q590,240 560,260 L490,230 Z',
        },
        {
            id: 'kalbi',
            name: 'Kalbi',
            // Ribs/Belly (Front/Middle lower)
            d: 'M230,240 L360,220 L350,320 Q280,330 240,300 Z',
        },
        {
            id: 'harami',
            name: 'Harami',
            // Diaphragm (Near Kalbi/Loin)
            d: 'M360,220 L490,230 L480,280 L350,320 Z',
        },
        {
            id: 'shimacho',
            name: 'Shimacho',
            // Intestine (Rear lower)
            d: 'M480,280 L560,260 Q550,320 500,340 L450,330 Z',
        }
    ];

    // Detailed silhouette
    const cowSilhouette = `
    M60,160 Q80,150 100,155 
    L140,140 Q180,120 240,130 
    L480,125 Q580,130 620,190 
    Q640,280 600,350 L580,450 L540,450 L550,350 
    L450,380 L420,380 L430,460 L390,460 L380,380 
    L280,380 L260,460 L220,460 L230,360 
    Q180,350 160,280 
    L140,200 L100,190 Q60,200 60,160 Z
  `;

    return (
        <div className="relative w-full max-w-5xl mx-auto aspect-video flex items-center justify-center">
            <svg
                viewBox="0 0 700 500"
                className="w-full h-full drop-shadow-[0_0_25px_rgba(212,175,55,0.15)]"
            >
                {/* Main Silhouette Outline */}
                <path
                    d={cowSilhouette}
                    fill="#0f0f0f"
                    stroke="#333"
                    strokeWidth="1.5"
                    className="opacity-90"
                />

                {/* Meat Parts */}
                {parts.map((part) => (
                    <motion.path
                        key={part.id}
                        d={part.d}
                        fill={selectedPartId === part.id ? '#d4af37' : '#1a1a1a'}
                        stroke={selectedPartId === part.id ? '#fff' : '#b8860b'}
                        strokeWidth={selectedPartId === part.id ? '2' : '0.5'}
                        initial={{ opacity: 0, pathLength: 0 }}
                        animate={{
                            opacity: 1,
                            pathLength: 1,
                            fill: selectedPartId === part.id ? '#d4af37' : '#1a1a1a',
                            scale: selectedPartId === part.id ? 1.02 : 1,
                            filter: selectedPartId === part.id ? 'drop-shadow(0 0 10px rgba(212,175,55,0.5))' : 'none'
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        whileHover={{
                            scale: 1.02,
                            fill: '#333',
                            cursor: 'pointer'
                        }}
                        onClick={() => onSelectPart(part.id)}
                        className="transition-all duration-300 origin-center"
                    />
                ))}

                {/* Decorative Labels/Lines */}
                <line x1="100" y1="155" x2="140" y2="140" stroke="#333" strokeWidth="1" />
                <circle cx="620" cy="190" r="2" fill="#d4af37" className="animate-pulse opacity-30" />
            </svg>
        </div>
    );
};

export default CowMap;
