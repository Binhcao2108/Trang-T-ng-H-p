/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ExternalLink, LayoutDashboard, Wifi } from 'lucide-react';
import { projects } from './data';

export default function App() {
  // Group projects by category
  const categories = Array.from(new Set(projects.map(p => p.category)));

  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 relative overflow-hidden">
      {/* Network / Tech Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] mix-blend-screen"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[128px] mix-blend-screen"></div>
        
        {/* Giant WiFi Symbol for WiFi 7 vibe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-cyan-400">
           <Wifi className="w-[120vw] h-[120vh]" strokeWidth={0.5} />
        </div>

        {/* Tech Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-12 text-center sm:text-left border-b border-slate-800/80 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center sm:justify-start gap-5 mb-4"
          >
            <div className="p-4 bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.15)] border border-cyan-500/30">
              <LayoutDashboard className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 pb-1">
                TOOL BY KTCN
              </h1>
              <p className="text-lg text-slate-400 mt-2 font-medium">
                Danh sách tổng hợp các trang web báo cáo và hệ thống mô phỏng
              </p>
            </div>
          </motion.div>
        </header>

        <div className="space-y-12">
          {categories.map((category, catIndex) => {
            const categoryProjects = projects.filter(p => p.category === category);
            
            return (
              <motion.section 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-xl font-bold text-slate-200 tracking-tight">
                    {category}
                  </h2>
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryProjects.map((project, index) => {
                    const Icon = project.icon;
                    return (
                      <motion.a
                        key={project.id}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: (catIndex * 0.1) + (index * 0.05), ease: "easeOut" }}
                        className="group relative flex flex-col bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 shadow-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        <div className="relative z-10 flex items-start justify-between mb-5">
                          <div className={`p-3.5 rounded-xl text-white ${project.color} shadow-[0_0_15px_rgba(0,0,0,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)] backdrop-blur-sm">
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </span>
                              <span>Hoạt động</span>
                            </span>
                            <div className="p-2 rounded-full bg-slate-800/80 text-slate-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors backdrop-blur-sm border border-slate-700/50 group-hover:border-cyan-500/30">
                              <ExternalLink className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                        <div className="relative z-10 flex-1 flex flex-col justify-end">
                          <h3 className="text-xl font-semibold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-sm text-slate-400 leading-relaxed font-medium">
                            {project.description}
                          </p>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
