import { motion } from 'motion/react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { Overview } from './pages/Overview';
import { Algorithms } from './pages/Algorithms';
import { Analysis } from './pages/Analysis';
import { VoiceControl } from './pages/VoiceControl';

export default function App() {
  return (
    <Router>
      <div className="w-full h-screen bg-[#0A0A0B] text-[#E0E0E0] font-sans flex flex-col overflow-hidden">
        <Header />
        
        <div className="flex flex-1 min-h-0 overflow-hidden relative">
          <Sidebar />
          
          <main className="flex-1 overflow-y-auto custom-scrollbar w-full relative group scroll-smooth">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(34,211,238,0.02)_0%,_transparent_50%)] pointer-events-none" />
            
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
               <motion.div 
                 className="absolute w-[500px] h-[500px] bg-[#22D3EE]/5 rounded-full blur-[120px]"
                 animate={{ 
                   x: [0, 150, 0], 
                   y: [0, 100, 0],
                   scale: [1, 1.2, 1] 
                 }}
                 transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                 style={{ top: '-10%', left: '-10%' }}
               />
               <motion.div 
                 className="absolute w-[600px] h-[600px] bg-[#A78BFA]/5 rounded-full blur-[150px]"
                 animate={{ 
                   x: [0, -200, 0], 
                   y: [0, -150, 0],
                   scale: [1, 1.3, 1] 
                 }}
                 transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                 style={{ bottom: '-20%', right: '-10%' }}
               />
               <motion.div 
                 className="absolute w-[400px] h-[400px] bg-[#F27D26]/5 rounded-full blur-[100px]"
                 animate={{ 
                   x: [0, 100, -50, 0], 
                   y: [0, -100, 50, 0],
                   scale: [1, 1.5, 1] 
                 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 style={{ top: '40%', right: '20%' }}
               />
            </div>

            <div className="relative z-10 w-full">
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/algorithms" element={<Algorithms />} />
                <Route path="/analysis" element={<Analysis />} />
                <Route path="/voice-api" element={<VoiceControl />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}
