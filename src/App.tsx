/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sprout, 
  Map, 
  Cpu, 
  RefreshCw, 
  Award, 
  Globe, 
  Compass, 
  BookOpen, 
  FileCheck, 
  MonitorPlay,
  Flame,
  Leaf,
  Wrench
} from 'lucide-react';
import { Language, SweepLog } from './types';
import RobotSimulation from './components/RobotSimulation';
import HeatMapAnalysis from './components/HeatMapAnalysis';
import MaterialTransformation from './components/MaterialTransformation';
import ResearchBoard from './components/ResearchBoard';
import DemoVideo from './components/DemoVideo';
import RobotAnatomy from './components/RobotAnatomy';

export default function App() {
  const [language, setLanguage] = useState<Language>('zh');
  const [activeTab, setActiveTab] = useState<'sim' | 'heatmap' | 'anatomy' | 'lab' | 'board' | 'pitch'>('sim');
  const [globalLeavesWeight, setGlobalLeavesWeight] = useState<number>(315.4); // Cumulative mass grams

  // Initialize logs stream shared between simulator and panel list
  const [logs, setLogs] = useState<SweepLog[]>([
    {
      id: 'init-1',
      timestamp: '08:15:30',
      locationZh: '银杏小径',
      locationEn: 'Ginkgo Path',
      weight: 12.4,
      dominantTypeZh: '银杏',
      dominantTypeEn: 'Ginkgo',
    },
    {
      id: 'init-2',
      timestamp: '08:24:12',
      locationZh: '博学楼枫林幽道',
      locationEn: 'Maple Lane',
      weight: 18.5,
      dominantTypeZh: '枫树',
      dominantTypeEn: 'Maple',
    },
    {
      id: 'init-3',
      timestamp: '08:35:50',
      locationZh: '中央广场',
      locationEn: 'Main Square',
      weight: 22.8,
      dominantTypeZh: '法国梧桐',
      dominantTypeEn: 'Platanus',
    },
  ]);

  const handleLeavesCollected = (grams: number) => {
    setGlobalLeavesWeight((prev) => Math.round((prev + grams) * 10) / 10);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 pb-16" id="app-scaffold">
      
      {/* Top Ambient Light Glow Backgrounds */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-emerald-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-24 h-64 w-64 bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />

      {/* Global Interactive Header */}
      <header className="relative border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md z-30" id="header-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & Bilingual Slogan */}
          <div className="flex items-center space-x-3.5 text-center md:text-left">
            <div className="p-2 bg-gradient-to-tr from-emerald-600 to-yellow-500 rounded-xl shadow-lg relative flex items-center justify-center">
              <Leaf className="h-6 w-6 text-white animate-pulse" />
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-emerald-400 to-yellow-400 blur opacity-15" />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-2 justify-center md:justify-start">
                <h1 className="font-display font-bold text-lg sm:text-2xl text-slate-100 tracking-tight">
                  LeafBot
                </h1>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700/60 text-slate-400">
                  v1.2 PROTOTYPE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'zh' 
                  ? '落叶去哪儿了？从落叶地图到绿色环保包装' 
                  : 'Where Do Fallen Leaves Go? From Leaf-density Map to Eco-friendly Packaging'}
              </p>
            </div>
          </div>

          {/* Core Analytics Global Counter widgets & Lang Toggle */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center">
            
            {/* Global catalog weight */}
            <div className="bg-slate-950/60 border border-slate-800/80 px-4 py-2 rounded-xl text-center shadow-inner">
              <span className="block text-[8px] sm:text-[9px] text-slate-500 font-mono tracking-wider uppercase">
                {language === 'zh' ? '实测枯叶综合采收总重' : 'Total Cataloged Leaves'}
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-yellow-400 tracking-tight flex items-center justify-center gap-1">
                {globalLeavesWeight.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                <span className="text-[10px] text-slate-500">grams</span>
              </span>
            </div>

            {/* Global Natural History Day Badge */}
            <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-800/35 px-3 py-1.5 rounded-xl">
              <Award className="h-4.5 w-4.5 text-emerald-400" />
              <div className="text-left font-mono">
                <span className="block text-[8px] text-slate-500 leading-none">GNHD THEME</span>
                <span className="text-[10px] text-emerald-300 font-bold font-sans">
                  {language === 'zh' ? '环球自然日 2026' : 'Global Natural History Day'}
                </span>
              </div>
            </div>

            {/* Master Bilingual language switcher */}
            <button
              onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
              className="p-2 border border-slate-700/60 hover:bg-slate-800 rounded-xl text-slate-300 hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer shadow-sm"
              id="lang-toggle-button"
              title="切换语言 / Toggle Language"
            >
              <Globe className="h-4.5 w-4.5 text-cyan-400" />
              <span>{language === 'zh' ? 'English' : '中文'}</span>
            </button>

          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 relative z-20" id="main-content-layout">
        
        {/* Core Description Quote Slogans */}
        <div className="mb-8 text-center max-w-3xl mx-auto" id="slogan-box">
          <p className="font-display font-semibold text-lg sm:text-2xl text-slate-200 tracking-wide leading-snug">
            {language === 'zh' 
              ? '“落叶并不是无用的废弃垃圾，它也是一组蕴含着大气温度、风力及长纤维资源的自然数据”'
              : '“Fallen leaves are not merely solid waste. They are high-fiber organic datasets reflecting local microclimates.”'}
          </p>
          <div className="flex justify-center items-center gap-4 mt-3 text-slate-400 font-mono text-xs">
            <span>📚 {language === 'zh' ? '自主遥感地图' : 'Autonomous Heatmapping'}</span>
            <span>•</span>
            <span>🌪️ {language === 'zh' ? '流体力学风口预测' : 'Aerodynamic Wind Shadow'}</span>
            <span>•</span>
            <span>📦 {language === 'zh' ? '100%可以生降解包装卡包' : '100% Biodegradable Packaging'}</span>
          </div>
        </div>

        {/* Dynamic Navigation Row Slots */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 select-none" id="dashboard-navbar">
          
          {/* Tab 1: Robot sweeping simulation */}
          <button
            onClick={() => setActiveTab('sim')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'sim' 
                ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-[0_4px_12px_rgba(16,185,129,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-sim"
          >
            <Cpu className="h-4 w-4" />
            {language === 'zh' ? 'LeafBot 智能清扫模拟器' : 'LeafBot Sweeping Simulator'}
          </button>

          {/* Tab 1.5: Robot Anatomy Design */}
          <button
            onClick={() => setActiveTab('anatomy')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'anatomy' 
                ? 'bg-rose-500 border-rose-400 text-slate-950 shadow-[0_4px_12px_rgba(244,63,94,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-anatomy"
          >
            <Wrench className="h-4 w-4" />
            {language === 'zh' ? '机器人外形与拆解' : 'Robot Anatomy & Design'}
          </button>

          {/* Tab 2: Leaf density heatmap */}
          <button
            onClick={() => setActiveTab('heatmap')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'heatmap' 
                ? 'bg-orange-500 border-orange-400 text-slate-950 shadow-[0_4px_12px_rgba(249,115,22,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-heatmap"
          >
            <Map className="h-4 w-4" />
            {language === 'zh' ? '2D 校园落叶热力图' : '2D Leaf Density Heatmap'}
          </button>

          {/* Tab 3: Recycling Pulp Lab */}
          <button
            onClick={() => setActiveTab('lab')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'lab' 
                ? 'bg-yellow-500 border-yellow-400 text-slate-950 shadow-[0_4px_12px_rgba(234,179,8,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-lab"
          >
            <RefreshCw className="h-4 w-4 animate-spin-slow" />
            {language === 'zh' ? '材料转化与制样品实验室' : 'Recycled Packaging Lab'}
          </button>

          {/* Tab 4: Tri fold exhibition Board */}
          <button
            onClick={() => setActiveTab('board')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'board' 
                ? 'bg-purple-500 border-purple-400 text-white shadow-[0_4px_12px_rgba(168,85,247,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-board"
          >
            <FileCheck className="h-4 w-4" />
            {language === 'zh' ? '环球自然日研究展览板' : 'GNHD Poster Tri-Fold'}
          </button>

          {/* Tab 5: Dynamic narrative pitch simulator */}
          <button
            onClick={() => setActiveTab('pitch')}
            className={`px-4 py-2.5 rounded-xl border font-sans font-semibold text-xs sm:text-sm tracking-tight transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'pitch' 
                ? 'bg-rose-500 border-rose-400 text-white shadow-[0_4px_12px_rgba(244,63,94,0.25)] font-bold' 
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-white'
            }`}
            id="nav-tab-pitch"
          >
            <MonitorPlay className="h-4 w-4" />
            {language === 'zh' ? '1分钟多媒体演示视频' : '1-Min Pitch Video Simulator'}
          </button>

        </div>

        {/* Animated dynamic tab routing panels viewport */}
        <div id="dashboard-viewport" className="min-h-[450px]">
          <AnimatePresence mode="wait">
            {activeTab === 'sim' && (
              <motion.div
                key="sim-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <RobotSimulation 
                  language={language} 
                  onLeavesCollected={handleLeavesCollected} 
                  logs={logs}
                  setLogs={setLogs}
                />
              </motion.div>
            )}

            {activeTab === 'anatomy' && (
              <motion.div
                key="anatomy-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <RobotAnatomy language={language} />
              </motion.div>
            )}

            {activeTab === 'heatmap' && (
              <motion.div
                key="heatmap-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <HeatMapAnalysis language={language} />
              </motion.div>
            )}

            {activeTab === 'lab' && (
              <motion.div
                key="lab-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <MaterialTransformation language={language} />
              </motion.div>
            )}

            {activeTab === 'board' && (
              <motion.div
                key="board-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <ResearchBoard language={language} />
              </motion.div>
            )}

            {activeTab === 'pitch' && (
              <motion.div
                key="pitch-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <DemoVideo language={language} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* Global Footer credits adhering to architectural honesty (no telemetry logs clutter) */}
      <footer className="mt-20 border-t border-slate-900 bg-slate-950/40 py-6 text-center text-xs text-slate-500 font-mono" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 LeafBot Eco-Design Team • Bilingual Project Proposal Dashboard Edition</p>
          <p className="flex items-center gap-1">
            🌿 <span className="font-semibold text-slate-400">Reduce • Map • Transform</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
