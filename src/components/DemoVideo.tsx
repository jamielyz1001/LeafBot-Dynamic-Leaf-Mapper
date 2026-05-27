/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, SkipForward, SkipBack, Circle, Eye, MonitorPlay, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface DemoVideoProps {
  language: Language;
}

interface VideoScene {
  startSecond: number;
  endSecond: number;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  illustrationType: 'problem' | 'robot' | 'map' | 'recycling';
}

export default function DemoVideo({ language }: DemoVideoProps) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const scenes: VideoScene[] = [
    {
      startSecond: 0,
      endSecond: 12,
      titleZh: '选题缘起：落叶是数据，非垃圾',
      titleEn: 'Foliage are Ecological Data, Not Trash',
      subtitleZh: '“落叶并不是无用的城市垃圾，它们是树木生命的凝结和宝贵的生态纤维数据。我们的课题由此拉开序幕。”',
      subtitleEn: '“Fallen leaves are not simply waste; they are wood-fiber assets and key environmental clues waiting to be digitized.”',
      illustrationType: 'problem',
    },
    {
      startSecond: 12,
      endSecond: 28,
      titleZh: 'LeafBot 工作流程及自动巡航',
      titleEn: 'LeafBot Navigation & Sweeping',
      subtitleZh: '“我们设计了一台小型两轮清扫机器人原型。搭载底部光电传感器和高效小滚刷，能沿着固定路线巡航并对落叶精细收集。”',
      subtitleEn: '“We developed a small two-wheeled LeafBot prototype. Leveraging tracking sensors and rotary sweeps, it orbits campus walks.”',
      illustrationType: 'robot',
    },
    {
      startSecond: 28,
      endSecond: 44,
      titleZh: '数据分析：绘制落叶热力密度图',
      titleEn: 'Spatial Intelligence: Foliage Heatmaps',
      subtitleZh: '“收集过程产生的质量信息通过无线反馈。通过 10x10 的格网标定，我们勾勒出一张实测校园热力平面分布图，指示风口堆积点。”',
      subtitleEn: '“Telemetric weight streams sync back wirelessly. Grid coordinates compile a campus-wide heat density map spotting wind-eddies.”',
      illustrationType: 'map',
    },
    {
      startSecond: 44,
      endSecond: 60,
      titleZh: '材料再生：制做落叶再生包装',
      titleEn: 'Material Cycle: Turning Leaves into Packaging',
      subtitleZh: '“收集到的枯叶洗净、晒干、粉碎并混和天然淀粉及少部分回收纸浆，高压浇铸成我们完全生物降解的环保信纸或纸盒！”',
      subtitleEn: '“Collected foliage undergoes washing, dehydrating, pulverizing, and blending with potato starch to press eco-friendly card packaging!”',
      illustrationType: 'recycling',
    },
  ];

  // Tick timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 60) {
            setIsPlaying(false);
            return 0; // reset on complete
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const activeScene = scenes.find(
    (scene) => currentTime >= scene.startSecond && currentTime < scene.endSecond
  ) || scenes[0];

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progress = clickX / rect.width;
    setCurrentTime(Math.min(60, Math.max(0, Math.round(progress * 60))));
  };

  const skipForward = () => {
    setCurrentTime((prev) => Math.min(60, prev + 10));
  };

  const skipBack = () => {
    setCurrentTime((prev) => Math.max(0, prev - 10));
  };

  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 shadow-xl flex flex-col" id="demo-presentation-player">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-5">
        <div>
          <h3 className="font-sans font-semibold text-slate-100 flex items-center gap-1.5 text-base sm:text-lg">
            <MonitorPlay className="h-5 w-5 text-purple-400" />
            {language === 'zh' ? '1分钟环球自然日多媒体演示视频 (交互式模拟)' : '1-Minute GNHD Project Presentation (Interactive Simulator)'}
          </h3>
          <p className="text-xs text-slate-400">
            {language === 'zh' ? '完整讲述从“枯叶数据观察”到“机器人巡航”再到“再生包装箱制作”的全套方案' : 'A fully synchronized timeline narrative going over the complete environmental research thesis'}
          </p>
        </div>
      </div>

      {/* Styled Mock Video Monitor Frame */}
      <div className="relative bg-black rounded-xl overflow-hidden aspect-video border-2 border-slate-800 flex flex-col justify-between" id="mock-video-frame">
        
        {/* Top bar indicators */}
        <div className="p-3 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center text-[10px] font-mono z-10 text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse inline-block" />
            REC HD 1080P • BILINGUAL BROADCAST
          </span>
          <span>CAMPUS BOT TOUR : {currentTime}s / 60s</span>
        </div>

        {/* Dynamic Canvas Slides depending on scenario second */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950 p-6" id="video-slide-viewport">
          
          {/* Subtle grid lines background to look sci fi */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

          <AnimatePresence mode="wait">
            {/* Slide 1: Problem */}
            {activeScene.illustrationType === 'problem' && (
              <motion.div
                key="scene-problem"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center space-y-4 max-w-md z-0"
              >
                {/* Visual rendering of falling graphic leaves */}
                <div className="relative h-28 flex justify-center items-center">
                  <div className="h-16 w-16 rounded-full border border-orange-500/30 flex items-center justify-center bg-orange-950/20">
                    <span className="text-4xl">🍂</span>
                  </div>
                  {/* Floating falling decoration lines */}
                  <span className="absolute left-1/4 top-4 text-amber-500 text-lg animate-bounce">🍂</span>
                  <span className="absolute right-1/4 bottom-4 text-yellow-500 text-xl animate-bounce delay-300">🍁</span>
                  <span className="absolute right-10 top-10 text-orange-400 text-sm animate-pulse">🍃</span>
                </div>
                <div>
                  <span className="text-xs bg-orange-500/10 border border-orange-500/30 text-orange-400 px-2.5 py-1 rounded">
                    {language === 'zh' ? '痛点：落叶被混为固体垃圾' : 'Pain Point: Fallen Leaves as Waste'}
                  </span>
                  <h4 className="text-slate-100 font-bold text-sm mt-2">
                    {language === 'zh' ? '每年千万落叶，去路仅有堆肥和焚烧' : 'Millions of Tons Incinerated Annually'}
                  </h4>
                </div>
              </motion.div>
            )}

            {/* Slide 2: Robot Patrol */}
            {activeScene.illustrationType === 'robot' && (
              <motion.div
                key="scene-robot"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center space-y-4 max-w-sm z-0"
              >
                <div className="relative h-24 flex justify-center items-center">
                  <div className="h-16 w-16 bg-slate-800 border-2 border-slate-300 rounded-xl relative flex items-center justify-center shadow-lg">
                    {/* Glowing scanning laser lines */}
                    <div className="absolute inset-x-2 top-2 h-0.5 bg-red-500 opacity-60 animate-[ping_1.5s_infinite]" />
                    <span className="text-2xl font-mono text-cyan-300 font-bold">L-Bot</span>
                  </div>
                  {/* Sweep sweeping animations side wheels */}
                  <div className="absolute -left-6 h-5 w-5 bg-yellow-500/20 border border-yellow-500/40 rounded-full animate-spin flex items-center justify-center text-[10px]">🌀</div>
                  <div className="absolute -right-6 h-5 w-5 bg-yellow-500/20 border border-yellow-500/40 rounded-full animate-spin flex items-center justify-center text-[10px]">🌀</div>
                </div>
                <div>
                  <span className="text-xs bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-2.5 py-1 rounded">
                    {language === 'zh' ? '设计：微型自动化扫拾小车' : 'Design: Micro Autonomous Scraper'}
                  </span>
                  <h4 className="text-slate-100 font-bold text-sm mt-2">
                    {language === 'zh' ? '算法巡航：跟踪光敏反射精准导向收集' : 'Sensor guiding prevents tile scratching'}
                  </h4>
                </div>
              </motion.div>
            )}

            {/* Slide 3: Map Overlay */}
            {activeScene.illustrationType === 'map' && (
              <motion.div
                key="scene-map"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center space-y-4 max-w-md z-0"
              >
                {/* Glowing target cross hair plotting */}
                <div className="relative h-24 w-full flex items-center justify-center">
                  <div className="h-20 w-44 rounded border border-dashed border-red-500/40 bg-red-950/20 relative overflow-hidden flex items-center justify-center">
                    {/* Glowing target dot dots */}
                    <span className="absolute h-5 w-5 rounded-full bg-red-500/60 blur-md animate-ping" />
                    <span className="h-2 w-2 rounded-full bg-red-400 z-10" />
                    <span className="font-mono text-[9px] text-red-300 absolute left-2 top-2">GRID_DENSITY: 85%</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs bg-red-500/10 border border-red-500/30 text-red-400 px-2.5 py-1 rounded">
                    {language === 'zh' ? '成果：2D 空间落叶热力学模型' : 'Outcome: Spatial Density Heatmaps'}
                  </span>
                  <h4 className="text-slate-100 font-bold text-sm mt-2">
                    {language === 'zh' ? '风眼汇集点清晰暴露，按需差额出动' : 'No more repetitive runs to tidy squares'}
                  </h4>
                </div>
              </motion.div>
            )}

            {/* Slide 4: Recycling pulping */}
            {activeScene.illustrationType === 'recycling' && (
              <motion.div
                key="scene-recycling"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="text-center space-y-4 max-w-sm z-0"
              >
                <div className="relative h-24 flex justify-center items-center">
                  <div className="h-16 w-16 rounded bg-amber-950/15 border border-amber-800 flex items-center justify-center text-center">
                    <span className="text-2xl animate-[spin_40s_linear_infinite]">⚙️</span>
                  </div>
                  <span className="text-2xl mx-2">➡️</span>
                  <div className="h-16 w-14 bg-amber-800 border-2 border-dashed border-amber-300 rounded shadow-lg flex items-center justify-center font-mono font-bold text-amber-200 text-xs">
                    ECO PAPER
                  </div>
                </div>
                <div>
                  <span className="text-xs bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-1 rounded">
                    {language === 'zh' ? '利用：马铃薯淀粉黏结配浆压件' : 'Utilize: Starch Binders & Pressing'}
                  </span>
                  <h4 className="text-slate-100 font-bold text-sm mt-2">
                    {language === 'zh' ? '枯叶变成精美画纸与便携手提盒袋' : 'Completely carbon-neutral, zero waste'}
                  </h4>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Narrated Subtitles Overlay in current scene */}
        <div className="p-4 bg-gradient-to-t from-black to-black/85 text-center min-h-[70px] z-10 flex flex-col justify-center border-t border-slate-900">
          <p className="text-yellow-405 text-xs sm:text-sm font-sans font-medium select-none text-yellow-400">
            {language === 'zh' ? activeScene.subtitleZh : activeScene.subtitleEn}
          </p>
        </div>
      </div>

      {/* Synchronized Audio waveforms & visualizers to look like high production audio play */}
      <div className="bg-slate-950 px-4 py-3 border border-slate-800 rounded-lg flex items-center justify-between mt-4">
        <div className="flex items-center space-x-3.5">
          {/* Waveform columns */}
          <div className="flex items-end h-8 space-x-0.5" id="audio-waveform-bars">
            {Array.from({ length: 11 }).map((_, i) => {
              const heights = [ 12, 28, 16, 32, 24, 18, 28, 14, 20, 10, 24 ];
              const animationDurations = [ 0.8, 1.2, 0.9, 1.5, 1.1, 0.7, 1.3, 0.8, 1.2, 0.6, 1.1 ];
              return (
                <div 
                  key={i}
                  style={{ 
                    height: isPlaying ? '100%' : '20%',
                    maxHeight: `${heights[i]}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${animationDurations[i]}s`
                  }}
                  className={`w-1 bg-purple-500 rounded-t-sm ${isPlaying ? 'animate-[pulse_1s_ease-in-out_infinite]' : ''}`}
                />
              );
            })}
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-mono tracking-wider uppercase">NARRATION CHANNEL</span>
            <span className="text-xs transition-colors font-mono font-medium text-slate-350">
              {currentTime > 0 ? (language === 'zh' ? `模拟主讲音频轨已加载 (${isMuted ? '静音' : '开启'})` : `Acoustics synced (${isMuted ? 'Muted' : 'Unmuted'})`) : (language === 'zh' ? '就绪，点击播放按钮开始视频连读' : 'Ready, click Play to stream video narrative')}
            </span>
          </div>
        </div>

        {/* Interactive sound toggler */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 border border-slate-800 hover:border-slate-705 text-slate-350 hover:text-white rounded-lg transition-all"
          id="btn-volume-toggle"
          title={isMuted ? 'Unmute narration' : 'Mute narration'}
        >
          {isMuted ? <VolumeX className="h-4.5 w-4.5 text-red-400" /> : <Volume2 className="h-4.5 w-4.5 text-cyan-400" />}
        </button>
      </div>

      {/* Video Bar Timeline Ticker & Interactive scene bounds */}
      <div className="space-y-2 mt-4">
        {/* Timeline Line */}
        <div 
          onClick={handleBarClick}
          className="h-3 w-full bg-slate-950 rounded-full cursor-pointer relative overflow-hidden flex items-center border border-slate-800"
          id="timeline-gutter"
        >
          {/* Active playhead width */}
          <div 
            className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 transition-all duration-200"
            style={{ width: `${(currentTime / 60) * 100}%` }}
          />
          {/* Zone boundary notches on timeline */}
          <div className="absolute left-[20%] h-full w-[1.5px] bg-slate-800" />
          <div className="absolute left-[46.6%] h-full w-[1.5px] bg-slate-800" />
          <div className="absolute left-[73.3%] h-full w-[1.5px] bg-slate-800" />
        </div>

        {/* Scene Labels beneath timeline bar */}
        <div className="grid grid-cols-4 gap-1 text-[9px] font-mono text-slate-500 text-center select-none">
          <div onClick={() => setCurrentTime(0)} className={`cursor-pointer transition-colors ${currentTime < 12 ? 'text-purple-400 font-bold' : ''}`}>
            0s • {language === 'zh' ? '选题背景' : 'Background'}
          </div>
          <div onClick={() => setCurrentTime(12)} className={`cursor-pointer transition-colors ${currentTime >= 12 && currentTime < 28 ? 'text-pink-400 font-bold' : ''}`}>
            12s • {language === 'zh' ? '机器人工作' : 'Robot Cruising'}
          </div>
          <div onClick={() => setCurrentTime(28)} className={`cursor-pointer transition-colors ${currentTime >= 28 && currentTime < 44 ? 'text-amber-400 font-bold' : ''}`}>
            28s • {language === 'zh' ? '热力密度图' : 'Density Mapping'}
          </div>
          <div onClick={() => setCurrentTime(44)} className={`cursor-pointer transition-colors ${currentTime >= 44 ? 'text-emerald-400 font-bold' : ''}`}>
            44s • {language === 'zh' ? '包装成型' : 'Material Pressing'}
          </div>
        </div>
      </div>

      {/* Main Playback Toggles */}
      <div className="flex justify-center items-center space-x-4 mt-5">
        <button
          onClick={skipBack}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all cursor-pointer"
          id="btn-skip-back"
          title="Rewind 10s"
        >
          <SkipBack className="h-4.5 w-4.5" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-3.5 rounded-full flex items-center justify-center shadow-lg transition-all transform hover:scale-110 cursor-pointer ${
            isPlaying ? 'bg-red-500 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-purple-500/20'
          }`}
          id="btn-vplay"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-white" />}
        </button>

        <button
          onClick={skipForward}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all cursor-pointer"
          id="btn-skip-forward"
          title="Forward 10s"
        >
          <SkipForward className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Quick video prompt explanation */}
      <div className="mt-4 p-4.5 bg-slate-950 border border-slate-800 rounded-xl leading-relaxed text-slate-400 text-xs flex gap-3">
        <Sparkles className="h-5 w-5 text-yellow-400 shrink-0" />
        <div>
          <span className="font-semibold text-slate-200 block mb-0.5">
            🎥 {language === 'zh' ? '1分钟演示讲解视频结构概要' : '1-Minute Script Narrative Blueprint'}
          </span>
          {language === 'zh' ? (
            <span>
              该模拟演示脚本完美拟合 <strong>环球自然日 (GNHD)</strong> 的一分钟快问快答演说制式：从发现枯叶堆杂问题导入
              ，展示搭载传感刷盘的 LeafBot 扫平作业，到提取云脑格网构建落叶平面密度热力图，并展示马铃薯浆黏结压成
              100% 生物可降解再生纸和折叠盒。不仅结构闭环，而且完全具备高度的说服力与研究深度！
            </span>
          ) : (
            <span>
              This multimedia layout maps directly to the strict 1-Minute Pitch constraints of Global Natural History Day (GNHD). It
              bridges leaf data discovery, autonomous LeafBot collection trails, cloud spatial coordination maps, and natural binder starch
              recycled castings, creating a powerful scientific showcase.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
