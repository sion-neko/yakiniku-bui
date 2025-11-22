import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Flame, ChefHat, Info } from 'lucide-react';

const PartDetail = ({ part, onClose }) => {
    if (!part) return null;

    // Calculate position to keep card on screen and near the part
    // Default offset
    let xOffset = 20;
    let yOffset = 0;

    // Adjust based on position to avoid going off screen
    // Assuming part.position is in % (0-100)
    const isRightSide = part.position.x > 50;
    const isBottomSide = part.position.y > 50;

    // If on the right, show card to the left
    if (isRightSide) xOffset = -340; // Card width approx 320px + padding

    // If on bottom, shift up
    if (isBottomSide) yOffset = -100;

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={part.id}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.3 }}
                style={{
                    left: `${part.position.x}%`,
                    top: `${part.position.y}%`,
                    marginLeft: xOffset,
                    marginTop: yOffset
                }}
                className="absolute z-50 w-80 bg-[#1a1a1a]/90 backdrop-blur-md border border-[#d4af37] rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden"
            >
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-400 hover:text-[#d4af37] transition-colors z-10 bg-black/20 rounded-full p-1"
                >
                    <X size={16} />
                </button>

                <div className="p-0">
                    {part.image && (
                        <div className="w-full h-40 overflow-hidden relative">
                            <img
                                src={part.image}
                                alt={part.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent opacity-80"></div>
                        </div>
                    )}

                    <div className="p-5 pt-2">
                        <header className="mb-4 border-b border-gray-700 pb-2">
                            <h2 className="text-2xl font-bold text-[#d4af37] font-jp mb-0.5">{part.name}</h2>
                            <p className="text-xs text-gray-400 font-light uppercase tracking-wider">{part.nameEn}</p>
                        </header>

                        <div className="space-y-3 text-sm">
                            <section>
                                <div className="flex items-center gap-1.5 mb-1 text-[#d4af37]">
                                    <Info size={14} />
                                    <h3 className="font-bold text-xs">特徴</h3>
                                </div>
                                <p className="text-gray-300 leading-snug text-xs">{part.description}</p>
                            </section>

                            <section>
                                <div className="flex items-center gap-1.5 mb-1 text-[#d4af37]">
                                    <Flame size={14} />
                                    <h3 className="font-bold text-xs">味・食感</h3>
                                </div>
                                <p className="text-gray-300 leading-snug text-xs">{part.taste}</p>
                            </section>

                            <section className="flex items-center justify-between bg-black/30 p-2 rounded border border-gray-800">
                                <div className="flex items-center gap-1.5 text-[#d4af37]">
                                    <ChefHat size={14} />
                                    <h3 className="font-bold text-xs">焼き方</h3>
                                </div>
                                <span className="font-medium text-white text-xs">{part.cooking}</span>
                            </section>

                            <div className="grid grid-cols-2 gap-2 pt-1">
                                <div className="bg-black/30 p-2 rounded border border-gray-800 text-center">
                                    <span className="block text-[10px] text-gray-500 mb-1">脂の量</span>
                                    <div className="flex justify-center gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1.5 h-4 rounded-sm ${i < part.fatLevel ? 'bg-[#d4af37]' : 'bg-gray-800'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-black/30 p-2 rounded border border-gray-800 text-center">
                                    <span className="block text-[10px] text-gray-500 mb-1">赤身の旨味</span>
                                    <div className="flex justify-center gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-1.5 h-4 rounded-sm ${i < part.redMeatLevel ? 'bg-[#8b0000]' : 'bg-gray-800'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative accent line */}
                <div className="h-1 w-full bg-gradient-to-r from-[#d4af37] to-[#8b0000]"></div>
            </motion.div>
        </AnimatePresence>
    );
};

export default PartDetail;
