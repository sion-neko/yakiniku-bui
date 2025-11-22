import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Cow3D from './components/Cow3D';
import PartDetail from './components/PartDetail';
import { meatParts } from './data/parts';

function App() {
  const [selectedPartId, setSelectedPartId] = useState(null);

  const handleSelectPart = (id) => {
    setSelectedPartId(id);
  };

  const handleCloseDetail = () => {
    setSelectedPartId(null);
  };

  const selectedPart = meatParts.find((p) => p.id === selectedPartId);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#d4af37] rounded-full blur-[150px] opacity-10"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#8b0000] rounded-full blur-[150px] opacity-10"></div>
      </div>

      <main className="relative z-10 w-full h-screen flex flex-col px-4 py-8">
        <header className="text-center mb-4 flex-shrink-0">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold mb-2 font-jp tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f9d976]"
          >
            和牛図鑑
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 font-light tracking-[0.2em] text-sm"
          >
            PREMIUM WAGYU GUIDE
          </motion.p>
        </header>

        <div
          className="flex-1 flex flex-row items-stretch justify-center relative w-full h-full gap-6 overflow-hidden"
          style={{ display: 'flex', flexDirection: 'row' }}
        >
          {/* Left Side: 3D Model */}
          <div
            className="flex-1 relative bg-black/20 rounded-2xl border border-white/5 overflow-hidden min-w-0"
            style={{ width: '50%' }}
          >
            <Cow3D
              onSelectPart={handleSelectPart}
              selectedPartId={selectedPartId}
            />

            {/* Instruction overlay within the 3D area */}
            {!selectedPartId && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-500 text-sm font-light tracking-widest pointer-events-none"
              >
                部位を選択してください
              </motion.div>
            )}
          </div>

          {/* Right Side: Detail Panel */}
          <div
            className="flex-1 min-w-0 h-full"
            style={{ width: '50%' }}
          >
            <PartDetail part={selectedPart} onClose={handleCloseDetail} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
