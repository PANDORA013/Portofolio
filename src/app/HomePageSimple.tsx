import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Award, Users } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-8 w-full">
          <div className="grid grid-cols-2 gap-20 items-center">
            {/* Left Side */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div className="inline-flex">
                <motion.span
                  className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase flex items-center gap-2"
                  whileHover={{
                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
                    borderColor: 'rgba(59, 130, 246, 0.5)'
                  }}
                >
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  DESAIN PORTOFOLIO EXHIBITION
                </motion.span>
              </motion.div>

              {/* Large 404 Number */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1
                  className="text-[140px] font-black text-white leading-none tracking-tighter"
                  style={{
                    textShadow: '0 10px 40px rgba(59, 130, 246, 0.2)'
                  }}
                >
                  404
                </h1>
              </motion.div>

              {/* Main Heading */}
              <div className="space-y-3">
                <motion.h2
                  className="text-7xl font-black text-white leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Boring<br />Invitations
                </motion.h2>
                <motion.h2
                  className="text-7xl font-black text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Not Found
                </motion.h2>
              </div>

              {/* Description */}
              <motion.p
                className="text-lg text-slate-400 max-w-md leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Ini bukan kartu undangan. <br/>
                <span className="text-cyan-400 font-semibold">Ini antarmuka.</span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex items-center gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-blue-500/40 transition-all uppercase text-sm tracking-wider flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ENTER EXHIBITION
                  <ArrowRight size={18} />
                </motion.button>
                <motion.button
                  className="px-8 py-4 bg-slate-800/50 text-white font-bold rounded-lg border border-slate-700 hover:bg-slate-700/50 transition-all uppercase text-sm tracking-wider"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Github
                </motion.button>
              </motion.div>

              {/* Tech Stack Footer */}
              <motion.div
                className="flex items-center gap-2 text-slate-500 text-xs uppercase tracking-wider pt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <span>TYPESCRIPT</span>
                <span>•</span>
                <span>FRAMER MOTION</span>
                <span>•</span>
                <span>TAILWIND CSS</span>
              </motion.div>
            </motion.div>

            {/* Right Side - Event Card */}
            <motion.div
              className="flex flex-col justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="bg-slate-800/30 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-8 space-y-6"
                style={{
                  boxShadow: '0 20px 60px rgba(59, 130, 246, 0.1)'
                }}
              >
                {/* Event Status */}
                <div className="space-y-3">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Event Status</p>
                  <motion.span
                    className="inline-flex px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 text-green-400 text-sm font-bold"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(34, 197, 94, 0)',
                        '0 0 20px rgba(34, 197, 94, 0.3)',
                        '0 0 20px rgba(34, 197, 94, 0)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ● OPEN
                  </motion.span>
                </div>

                {/* Event Title */}
                <div className="space-y-2">
                  <h3 className="text-5xl font-black text-white leading-tight">
                    Pameran<br/>
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      Desain<br/>Portofolio
                    </span>
                    <br/>2026
                  </h3>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>

                {/* Event Details */}
                <div className="space-y-4">
                  <div className="bg-slate-700/20 rounded-xl p-4 border border-slate-600/30">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Tanggal</p>
                    <p className="text-white font-bold text-lg">Kamis, 7 Mei 2026</p>
                  </div>

                  <div className="bg-slate-700/20 rounded-xl p-4 border border-slate-600/30">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Waktu</p>
                    <p className="text-white font-bold text-lg">15:30 WIB</p>
                  </div>

                  <div className="bg-slate-700/20 rounded-xl p-4 border border-slate-600/30">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-1">Lokasi</p>
                    <p className="text-white font-bold text-lg">Studio Desain Kampus</p>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="bg-slate-700/20 rounded-xl p-6 border-2 border-dashed border-slate-600/50 flex items-center gap-4">
                  <div className="bg-white p-3 rounded-lg">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded flex items-center justify-center text-white font-bold text-sm">
                      QR
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-300 text-sm font-semibold">Scan untuk membuka</p>
                    <p className="text-cyan-400 text-xs">Github / portofolio</p>
                  </div>
                </div>
              </motion.div>

              <motion.p
                className="text-slate-500 text-xs text-center mt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Made with ❤️ by <span className="text-cyan-400 font-semibold">Portfolio Team</span>
              </motion.p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
