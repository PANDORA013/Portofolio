import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, Star, GitBranch, Code, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { githubService, GitHubRepo } from './services/github';

export default function RepositoriesPage() {
  const navigate = useNavigate();
  const [repositories, setRepositories] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        setLoading(true);
        const repos = await githubService.getRepositories();
        setRepositories(repos);
      } catch (error) {
        console.error('Failed to fetch repositories:', error);
        setRepositories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRepositories();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-x-hidden" style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {/* Gradient Orbs */}
      <motion.div
        className="fixed top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      ></motion.div>
      <motion.div
        className="fixed bottom-1/3 left-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.1, 0.05, 0.1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      ></motion.div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            {/* Back Button */}
            <motion.button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-8 group"
              whileHover={{ x: -5 }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Kembali</span>
            </motion.button>

            <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-4">— PORTOFOLIO SHOWCASE</p>
            <h2 className="text-5xl font-black text-white leading-tight">
              Jelajahi Karya<br/>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Terbaik Saya
              </span>
            </h2>
          </motion.div>

          {/* Repositories Grid */}
          <div className="grid grid-cols-3 gap-6">
            {loading ? (
              // Loading skeleton
              Array.from({ length: 6 }).map((_, idx) => (
                <motion.div
                  key={idx}
                  className="relative group cursor-pointer h-80 rounded-2xl overflow-hidden border border-slate-700/30 bg-slate-800/20"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-pulse space-y-4">
                      <div className="w-16 h-16 bg-slate-700 rounded-full mx-auto"></div>
                      <div className="w-32 h-4 bg-slate-700 rounded mx-auto"></div>
                      <div className="w-24 h-3 bg-slate-700 rounded mx-auto"></div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : repositories.length > 0 ? (
              repositories.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  className="relative group cursor-pointer h-80 rounded-2xl overflow-hidden border border-slate-700/30 hover:border-blue-500/50 transition-all"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => window.open(repo.html_url, '_blank')}
                >
                  {/* Background with Logo */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800/40 to-slate-900/40">
                    {/* Repository Logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Circle Background */}
                        <motion.div
                          className="w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center border-2 border-cyan-500/30"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {/* Repo Initial */}
                          <span className="text-3xl font-black text-cyan-400">
                            {repo.name.charAt(0).toUpperCase()}
                          </span>
                        </motion.div>
                        <motion.div
                          className="absolute inset-0 rounded-full border border-cyan-500/20"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div>
                      <motion.div className="flex items-center gap-2 mb-3">
                        <Github className="w-5 h-5 text-cyan-400" />
                        <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">
                          {repo.language || 'Code'}
                        </span>
                      </motion.div>
                      <h3 className="text-white font-black text-xl mb-2 leading-tight">
                        {repo.name}
                      </h3>
                      <p className="text-slate-300 text-sm line-clamp-2">
                        {repo.description || 'No description available'}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400" />
                          <span className="text-slate-300 text-sm">{repo.stargazers_count}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <GitBranch className="w-4 h-4 text-blue-400" />
                          <span className="text-slate-300 text-sm">{repo.forks_count}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </div>
                  <motion.div
                    className="absolute top-4 right-4 bg-blue-500 px-4 py-2 rounded-full text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                  >
                    View Repo →
                  </motion.div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-3 text-center py-20">
                <Github className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">No repositories found</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          className="max-w-7xl mx-auto px-8 py-16 border-t border-slate-700/30 mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex justify-between items-center text-slate-500 text-xs uppercase tracking-wider">
            <p>WEB UI INSPIRED</p>
            <p>GITHUB PORTFOLIO • 2026</p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
