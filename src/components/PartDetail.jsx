import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Flame, ChefHat, Info } from 'lucide-react';

const PartDetail = ({ part, onClose }) => {
    if (!part) {
        return (
            <div className="h-full w-full bg-[#1a1a1a]/50 backdrop-blur-sm border border-white/5 rounded-xl flex items-center justify-center text-gray-500 font-light tracking-widest">
                <div className="text-center">
                    <p className="mb-2">SELECT PART</p>
                    <p className="text-xs opacity-50">部位を選択してください</p>
                </div>
            </div>
        );
    }

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={part.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full bg-[#1a1a1a]/90 backdrop-blur-md border border-[#d4af37] rounded-xl shadow-2xl overflow-hidden flex flex-col"
            >
                <div className="p-5 pt-4 flex-1 overflow-y-auto custom-scrollbar">
                    <div className="relative">
                        <button
                            onClick={onClose}
                            className="absolute -top-1 -right-1 text-gray-400 hover:text-[#d4af37] transition-colors z-10 bg-black/40 rounded-full p-1.5 backdrop-blur-sm"
                        >
                            <X size={16} />
                        </button>

                        <header className="mb-4 pb-3 border-b border-gray-700 flex items-start gap-3">
                            {part.image && (
                                <div
                                    className="flex-shrink-0 rounded-lg overflow-hidden border border-[#d4af37]/30"
                                    style={{ width: '100px', height: '100px', minWidth: '100px', minHeight: '100px', maxWidth: '100px', maxHeight: '100px' }}
                                >
                                    <img
                                        src={import.meta.env.BASE_URL + part.image}
                                        alt={part.name}
                                        className="object-cover"
                                        style={{ width: '100px', height: '100px' }}
                                    />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <h2 className="text-2xl font-bold text-[#d4af37] font-jp mb-1 leading-tight">{part.name}</h2>
                                <p className="text-xs text-gray-400 font-light uppercase tracking-wider">{part.nameEn}</p>
                            </div>
                        </header>
                    </div>

                    <div className="space-y-4 text-sm">
                        <section>
                            <div className="flex items-center gap-1.5 mb-1 text-[#d4af37]">
                                <Info size={14} />
                                <h3 className="font-bold text-xs">特徴</h3>
                            </div>
                            <p className="text-gray-300 leading-relaxed text-sm">{part.description}</p>
                        </section>

                        <section>
                            <div className="flex items-center gap-1.5 mb-1 text-[#d4af37]">
                                <Flame size={14} />
                                <h3 className="font-bold text-xs">味・食感</h3>
                            </div>
                            <p className="text-gray-300 leading-relaxed text-sm">{part.taste}</p>
                        </section>

                        <section className="flex items-center justify-between bg-black/30 p-3 rounded border border-gray-800">
                            <div className="flex items-center gap-1.5 text-[#d4af37]">
                                <ChefHat size={14} />
                                <h3 className="font-bold text-xs">焼き方</h3>
                            </div>
                            <span className="font-medium text-white text-sm">{part.cooking}</span>
                        </section>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="bg-black/30 p-3 rounded border border-gray-800 text-center">
                                <span className="block text-[10px] text-gray-500 mb-1.5">脂の量</span>
                                <div className="flex justify-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`w-2 h-5 rounded-sm ${i < part.fatLevel ? 'bg-[#d4af37]' : 'bg-gray-800'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="bg-black/30 p-3 rounded border border-gray-800 text-center">
                                <span className="block text-[10px] text-gray-500 mb-1.5">赤身の旨味</span>
                                <div className="flex justify-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`w-2 h-5 rounded-sm ${i < part.redMeatLevel ? 'bg-[#8b0000]' : 'bg-gray-800'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative accent line */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#d4af37] to-[#8b0000] flex-shrink-0"></div>
            </motion.div>
        </AnimatePresence>
    );
};

export default PartDetail;
