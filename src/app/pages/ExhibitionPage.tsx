import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Download, Share2, Eye } from 'lucide-react';

export default function ExhibitionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Gallery data
  const galleries = {
    '1': {
      title: 'Exhibition Experience Design',
      description: 'Desain modern dan futuristik untuk pengalaman pameran yang tak terlupakan.',
      mainImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1557672172-298e090d0f80?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop',
      ],
      details: {
        category: 'UI/UX Design',
        year: 2026,
        team: 'Design Studio',
        duration: '3 months',
        technologies: ['React', 'Tailwind CSS', 'Motion', 'Framer Motion'],
      },
      description_long: 'Proyek ini menggabungkan elemen desain futuristik dengan pengalaman pengguna yang intuitif. Setiap detail dirancang untuk menciptakan kesan mendalam dan menghibur pengunjung pameran.',
    },
    '2': {
      title: 'Portfolio Showcase Platform',
      description: 'Platform interaktif untuk menampilkan karya-karya kreatif dengan sistem navigasi yang revolusioner.',
      mainImage: 'https://images.unsplash.com/photo-1557672172-298e090d0f80?w=1200&h=800&fit=crop',
      gallery: [
        'https://images.unsplash.com/photo-1557672172-298e090d0f80?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop',
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop',
      ],
      details: {
        category: 'Web Development',
        year: 2026,
        team: 'Digital Agency',
        duration: '4 months',
        technologies: ['React Router', 'TypeScript', 'Tailwind CSS', 'Vite'],
      },
      description_long: 'Platform yang dirancang khusus untuk para profesional kreatif dengan fitur-fitur canggih untuk menampilkan portfolio mereka secara maksimal.',
    },
  };

  const currentGallery = galleries[id as keyof typeof galleries] || galleries['1'];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#050B1F] via-[#0B1635] to-[#050B1F] relative overflow-hidden" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {/* Animated grid background with parallax */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          x: mousePosition.x * 0.01,
          y: mousePosition.y * 0.01,
        }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 183, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 183, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </motion.div>

      {/* Enhanced animated glow effects */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[150px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      ></motion.div>
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[150px]"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      ></motion.div>

      {/* Scanning line effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 183, 255, 0.1) 50%, transparent 100%)',
          height: '200px',
        }}
        animate={{
          y: ['-200px', '100vh'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      ></motion.div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 py-12">
        {/* Header with back button */}
        <motion.div
          className="flex items-center justify-between mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all duration-300 hover:border-cyan-400/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={20} />
            <span>Kembali</span>
          </motion.button>

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.button
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Share2 size={20} />
            </motion.button>
            <motion.button
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Download size={20} />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-3 gap-8 mb-16">
          {/* Left sidebar - Info */}
          <motion.div
            className="col-span-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="sticky top-12 space-y-8">
              {/* Title */}
              <motion.div
                className="space-y-4"
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
              >
                <motion.span
                  className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 20px rgba(0, 183, 255, 0.3)',
                  }}
                >
                  EXHIBITION
                </motion.span>
                <h1 className="text-4xl font-bold text-white leading-tight">
                  {currentGallery.title}
                </h1>
                <p className="text-white/60 text-base leading-relaxed">
                  {currentGallery.description}
                </p>
              </motion.div>

              {/* Details cards */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {[
                  { label: 'KATEGORI', value: currentGallery.details.category },
                  { label: 'TAHUN', value: currentGallery.details.year },
                  { label: 'TIM', value: currentGallery.details.team },
                  { label: 'DURASI', value: currentGallery.details.duration },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 hover:border-cyan-400/30 transition-all"
                    whileHover={{
                      scale: 1.02,
                      boxShadow: '0 0 20px rgba(0, 183, 255, 0.1)',
                    }}
                  >
                    <p className="text-cyan-400/70 text-xs font-semibold mb-1">{item.label}</p>
                    <p className="text-white font-semibold">{item.value}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Technologies */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <p className="text-cyan-400/70 text-xs font-semibold">TEKNOLOGI</p>
                <div className="flex flex-wrap gap-2">
                  {currentGallery.details.technologies.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-semibold hover:border-cyan-400/30 transition-all"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Center - Main image */}
          <motion.div
            className="col-span-1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="relative group rounded-2xl overflow-hidden border border-white/10"
              style={{
                boxShadow: '0 0 60px rgba(0, 183, 255, 0.15)',
              }}
              whileHover={{
                boxShadow: '0 0 80px rgba(0, 183, 255, 0.3)',
              }}
            >
              <motion.img
                src={currentGallery.mainImage}
                alt={currentGallery.title}
                className="w-full h-full object-cover"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end justify-center pb-6"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  className="flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                  whileHover={{ scale: 1.05 }}
                >
                  <Eye size={16} />
                  Lihat Selengkapnya
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right sidebar - Gallery grid */}
          <motion.div
            className="col-span-1 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {currentGallery.gallery.map((img, idx) => (
              <motion.div
                key={idx}
                className="relative group rounded-xl overflow-hidden border border-white/10 cursor-pointer h-24"
                whileHover={{ scale: 1.05 }}
              >
                <motion.img
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Description section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-10"
            style={{
              boxShadow: '0 0 60px rgba(0, 183, 255, 0.1)',
            }}>
            <h2 className="text-2xl font-bold text-white mb-4">Tentang Proyek</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              {currentGallery.description_long}
            </p>
          </div>
        </motion.div>

        {/* Related exhibitions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-8">Pameran Serupa</h2>
          <div className="grid grid-cols-2 gap-6">
            {[1, 2].map((item) => (
              <motion.div
                key={item}
                className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden cursor-pointer group"
                whileHover={{
                  borderColor: 'rgba(0, 183, 255, 0.3)',
                  boxShadow: '0 0 30px rgba(0, 183, 255, 0.15)',
                }}
                onClick={() => navigate(`/exhibition/${item}`)}
              >
                <motion.div
                  className="relative h-48 overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={`https://images.unsplash.com/photo-155707${item === 1 ? '0791-2526d30994b5' : '1-298e090d0f80'}?w=600&h=400&fit=crop`}
                    alt="Related"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">Pameran Desain {item === 1 ? 'Modern' : 'Kontemporer'}</h3>
                  <p className="text-white/60 text-sm">Koleksi karya terbaik dari para desainer berbakat.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-20 text-center text-white/30 text-xs font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p>© 2026 Pameran Desain. Semua hak dilindungi.</p>
        </motion.div>
      </div>
    </div>
  );
}
