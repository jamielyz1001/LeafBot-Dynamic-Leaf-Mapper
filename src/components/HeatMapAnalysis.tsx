/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, Wind, Droplets, Smile, Thermometer, MapPin, Eye, Compass, TrendingUp, BarChart2 } from 'lucide-react';
import { Language } from '../types';

interface HeatMapAnalysisProps {
  language: Language;
}

interface CampusRegion {
  id: string;
  nameZh: string;
  nameEn: string;
  descZh: string;
  descEn: string;
  autumnDensity: number; // 0-100
  winterDensity: number; // 0-100
  dominantTreeZh: string;
  dominantTreeEn: string;
  windShadow: boolean;
  coords: { x: number; y: number; r: number };
}

export default function HeatMapAnalysis({ language }: HeatMapAnalysisProps) {
  const [seasonMode, setSeasonMode] = useState<'autumn' | 'winter'>('autumn');
  const [hoverRegion, setHoverRegion] = useState<CampusRegion | null>(null);
  const [weatherFactor, setWeatherFactor] = useState<number>(45); // slider 0-100 wind/humidity

  const regions: CampusRegion[] = [
    {
      id: 'r1',
      nameZh: '大零号湾沧源路梧桐街区',
      nameEn: 'Cangyuan Rd Platanus Avenue (Grand Zero Bay)',
      descZh: '大零号湾科创大厦周边沧源路两旁栽植了双排法国梧桐。秋季落叶非常集中。这附近是大零号湾的核心实验场地，LeafBot 机器人在这里进行首期清扫测试。',
      descEn: 'Cangyuan Road and Grand Zero Bay innovation hub area feature thick double-row Platanus trees. Primary robot operating territory.',
      autumnDensity: 85,
      winterDensity: 95,
      dominantTreeZh: '法国梧桐 (Platanus)',
      dominantTreeEn: 'London Plane tree (Platanus)',
      windShadow: true,
      coords: { x: 30, y: 25, r: 50 }
    },
    {
      id: 'r2',
      nameZh: '上海交大闵行校区西区大草坪 (风口阴区)',
      nameEn: 'SJTU Minhang West Lawn & Clock Tower',
      descZh: '上海交通大学电院、机械学院旁的广阔绿地。由于宏伟的建筑群与东转角形成局部狭管风口，飘散的银杏叶在此形成强劲的气旋式旋转汇集。',
      descEn: 'Stand-walls and campus buildings near SJTU Minhang West Lawn create micro-eddies, causing light gingko leaves to spiral and gather.',
      autumnDensity: 90,
      winterDensity: 40,
      dominantTreeZh: '金丝银杏 (Ginkgo) & 悬铃木',
      dominantTreeEn: 'Gold Ginkgo & Plane tree',
      windShadow: false,
      coords: { x: 70, y: 70, r: 40 }
    },
    {
      id: 'r3',
      nameZh: '闵行体育公园千米红枫长廊',
      nameEn: 'Minhang Sports Park Red Maple Belt',
      descZh: '清晨微风吹过千米枫林长廊，落叶犹如红地毯。质地较为潮湿且带有泥土微尘，对轮胎抓地力要求高，却是长纤维材料提取的优质落叶大仓。',
      descEn: 'Iconic scenic maple road. Moister fallen leaves inside park turf require active roller scrub state but render high fiber quality for eco pulp.',
      autumnDensity: 55,
      winterDensity: 75,
      dominantTreeZh: '三角红枫 (Maple)',
      dominantTreeEn: 'Trident Maple',
      windShadow: true,
      coords: { x: 25, y: 70, r: 35 }
    },
    {
      id: 'r4',
      nameZh: '浦江郊野公园树木林区 (背风角)',
      nameEn: 'Pujiang Forest Oak Yard',
      descZh: '浦江郊野公园林区深处背风坑洼地带。厚重的落叶栎树、樟树落叶积攒多年。机器人在此建立离网导航航线，能有效消除常年风积死角。',
      descEn: 'Wind shadow area inside Pujiang Country Park where hefty oak and camphor leaves decay slowly under static wind coverage.',
      autumnDensity: 40,
      winterDensity: 80,
      dominantTreeZh: '落叶栎树 (Oak)',
      dominantTreeEn: 'Chinese Cork Oak',
      windShadow: true,
      coords: { x: 75, y: 22, r: 45 }
    }
  ];

  // Colors for Heatmap values
  const getHeatLevelColor = (val: number) => {
    if (val >= 80) return 'rgba(239, 68, 68, 0.75)'; // Crimson alert density
    if (val >= 60) return 'rgba(249, 115, 22, 0.7)';  // Orange high density
    if (val >= 40) return 'rgba(234, 179, 8, 0.6)';   // Gold/Yellow moderate
    return 'rgba(52, 211, 153, 0.4)';                // Green low density
  };

  const getHeatText = (val: number) => {
    if (val >= 80) return language === 'zh' ? '极高密度 ⚠️' : 'Extreme (Critical)';
    if (val >= 60) return language === 'zh' ? '高落叶区 🍂' : 'High Density';
    if (val >= 40) return language === 'zh' ? '中度落叶 🍁' : 'Moderate';
    return language === 'zh' ? '微量覆盖 🍃' : 'Sparse';
  };

  // Weather simulated correlation: leaf fall speed multiplies with wind
  const estimatedHourlyFall = Math.round((weatherFactor * 0.45) + 2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="heatmap-data-dashboard">
      {/* 2D Grid Heat Map Renderer */}
      <div className="lg:col-span-7 bg-slate-900 border border-slate-700/60 rounded-xl p-5 shadow-xl flex flex-col justify-between" id="heatmap-canvas-panel">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
            <div>
              <h3 className="font-sans font-semibold text-slate-100 flex items-center gap-1.5 text-base sm:text-lg">
                <Layers className="h-5 w-5 text-red-400" />
                {language === 'zh' ? '2D 校园落叶热力密度模型' : 'Interactive Campus Heatmap Model'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'zh' ? '色块温度指示实落叶重量分布（单位：克/平方米）' : 'Grid overlays represent leaf density weights (g/m²)'}
              </p>
            </div>

            {/* Season/Month Toggle */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setSeasonMode('autumn')}
                className={`px-3 py-1 text-xs rounded transition-all font-sans font-medium cursor-pointer ${
                  seasonMode === 'autumn' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                    : 'text-slate-400'
                }`}
                id="btn-season-autumn"
              >
                {language === 'zh' ? '金秋 11月' : 'Late Autumn'}
              </button>
              <button
                onClick={() => setSeasonMode('winter')}
                className={`px-3 py-1 text-xs rounded transition-all font-sans font-medium cursor-pointer ${
                  seasonMode === 'winter' 
                    ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                    : 'text-slate-400'
                }`}
                id="btn-season-winter"
              >
                {language === 'zh' ? '初冬 12月' : 'Early Winter'}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-400 mb-4 inline-block bg-slate-950 rounded-lg px-3 py-1.5 border border-slate-800 leading-relaxed">
            💡 {language === 'zh' 
              ? '自然日研究法：通过将校园图纸进行 10x10 格网切分，利用落叶面积评估法配合色彩标定，发现各区域落叶分布高度不一。' 
              : 'Method: Dividing school maps into grid matrix coordinates to tag localized dispersion weights automatically.'}
          </p>

          {/* Map canvas */}
          <div 
            className="relative bg-slate-950 rounded-xl overflow-hidden min-h-[300px] border border-slate-800 shadow-inner flex items-center justify-center"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(15, 23, 42, 0.4) 0%, rgba(2, 6, 23, 0.9) 100%)'
            }}
            id="heatmap-interactive-grid"
          >
            {/* Blueprint Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
            
            {/* Campus structural path guides (Abstract design representation) */}
            <div className="absolute inset-[15%] rounded-full border border-slate-800/20 pointer-events-none z-0" />
            <div className="absolute w-full h-[3px] bg-slate-800/15 top-1/2 left-0 -translate-y-1/2 pointer-events-none z-0" />
            <div className="absolute h-full w-[3px] bg-slate-800/15 left-1/2 top-0 -translate-x-1/2 pointer-events-none z-0" />

            {/* Glowing heat aura blobs */}
            {regions.map((reg) => {
              const currentDensity = seasonMode === 'autumn' ? reg.autumnDensity : reg.winterDensity;
              const radiusMapped = reg.coords.r * (0.8 + currentDensity / 150);
              const colorBg = getHeatLevelColor(currentDensity);
              return (
                <div
                  key={reg.id}
                  style={{
                    left: `${reg.coords.x}%`,
                    top: `${reg.coords.y}%`,
                    width: `${radiusMapped * 2}px`,
                    height: `${radiusMapped * 2}px`,
                    backgroundColor: colorBg,
                    boxShadow: `0 0 ${radiusMapped / 2}px ${colorBg}`,
                    filter: 'blur(32px)',
                  }}
                  className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-700 pointer-events-none opacity-80"
                />
              );
            })}

            {/* Region pinpoint tags on map */}
            {regions.map((reg) => {
              const currentDensity = seasonMode === 'autumn' ? reg.autumnDensity : reg.winterDensity;
              return (
                <button
                  key={reg.id}
                  style={{ left: `${reg.coords.x}%`, top: `${reg.coords.y}%` }}
                  onMouseEnter={() => setHoverRegion(reg)}
                  onMouseLeave={() => setHoverRegion(null)}
                  onClick={() => setHoverRegion(reg)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full border border-slate-700/60 bg-slate-900/90 hover:bg-slate-800 shadow-md transition-all hover:scale-115 flex items-center justify-center cursor-pointer group"
                  id={`pinpoint-${reg.id}`}
                >
                  <MapPin className="h-4.5 w-4.5 text-orange-400 group-hover:text-red-400 transition-colors" />
                  
                  {/* Miniature radar pulse ring */}
                  <span className="absolute animate-ping inline-flex h-full w-full rounded-full border border-orange-500/20 opacity-75"></span>
                </button>
              );
            })}

            {/* Center pointer overlay prompt */}
            <div className="absolute right-4 bottom-4 bg-slate-900/90 border border-slate-800 px-3 py-2 rounded-lg text-[10px] font-mono text-slate-300 backdrop-blur z-10 flex items-center gap-2">
              <Eye className="h-4.5 w-4.5 text-orange-400" />
              <span>
                {language === 'zh' ? '悬停/点击地图坐标钉查看实测数据' : 'Hover pins to read micro environmental statistics'}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic spot metadata spotlight view */}
        <div className="mt-4 min-h-[90px] bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-center transition-all">
          {hoverRegion ? (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs"
            >
              <div className="flex justify-between items-start mb-1.5">
                <span className="font-semibold text-sm text-slate-100 flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-emerald-400" />
                  {language === 'zh' ? hoverRegion.nameZh : hoverRegion.nameEn}
                </span>
                <span className="text-[10px] bg-red-950/80 border border-red-800/40 text-red-300 font-mono font-bold px-2 py-0.5 rounded-full">
                  {getHeatText(seasonMode === 'autumn' ? hoverRegion.autumnDensity : hoverRegion.winterDensity)}
                  ({seasonMode === 'autumn' ? hoverRegion.autumnDensity : hoverRegion.winterDensity}%)
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-1.5">
                {language === 'zh' ? hoverRegion.descZh : hoverRegion.descEn}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-500 font-mono text-[10px]">
                <span>🌳 {language === 'zh' ? `植被树种: ${hoverRegion.dominantTreeZh}` : `Dominant: ${hoverRegion.dominantTreeEn}`}</span>
                <span>🌀 {language === 'zh' ? `空气背风角: ${hoverRegion.windShadow ? '是 (Wind Shadow)' : '否 (Open Conduit)'}` : `Wind Block: ${hoverRegion.windShadow ? 'YES' : 'NO'}`}</span>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-slate-500 py-3 text-xs flex flex-col items-center">
              <Compass className="h-8 w-8 opacity-25 mb-1.5 animate-[spin_5s_linear_infinite]" />
              <p>{language === 'zh' ? '请悬靠或手指触碰任意红色定位卡销以检索详情' : 'Awaiting campus wind tunnel coordinate spotlight lookup...'}</p>
            </div>
          )}
        </div>
      </div>

      {/* Model Analysis Weather correlation & Species stats */}
      <div className="lg:col-span-5 flex flex-col space-y-6" id="heatmap-analytics-charts">
        
        {/* Real-time Weather Variable Simulator Slider */}
        <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 shadow-xl">
          <h4 className="font-sans font-semibold text-slate-200 border-b border-slate-800 pb-2 mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Wind className="h-4.5 w-4.5 text-teal-400" />
              {language === 'zh' ? '微型气候变量联动模拟器' : 'Micro-Climatic Wind Factor Interactor'}
            </span>
          </h4>

          <div className="space-y-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'zh' 
                ? '拉动下方风速及空气湿度滑块，模拟对自然落叶堆叠速度产生的影响，这也有助于评估最佳的机器人清扫计划。' 
                : 'Drag the wind velocity slider directly below to simulate fallen foliage acceleration and plot optimal sweeps.'}
            </p>

            {/* Slider */}
            <div className="bg-slate-950 p-4 border border-slate-800 rounded-lg">
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1.5">
                <span className="flex items-center gap-1">
                  <Wind className="h-3.5 w-3.5 text-cyan-300" />
                  {language === 'zh' ? '模拟风速风力' : 'Simulated Wind Factor'}
                </span>
                <span className="font-bold text-cyan-400">
                  {weatherFactor} km/h (Level {(weatherFactor / 12).toFixed(0)})
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                value={weatherFactor}
                onChange={(e) => setWeatherFactor(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                id="wind-slider-control"
              />
              <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
                <span>{language === 'zh' ? '微风 🍂' : 'Calm breeze'}</span>
                <span>{language === 'zh' ? '八级强风 🌪️' : 'Extremity gale'}</span>
              </div>
            </div>

            {/* Weather correlations summary output */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/50 text-center">
                <span className="block text-[9px] text-slate-500 font-mono uppercase mb-0.5">
                  {language === 'zh' ? '评估落叶降落系数' : 'Hourly Foliage Drop'}
                </span>
                <span className="text-lg font-bold font-mono text-emerald-400 flex justify-center items-baseline gap-1">
                  ~{estimatedHourlyFall}
                  <span className="text-[10px] text-slate-400 font-normal">kg / hour</span>
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/50 text-center">
                <span className="block text-[9px] text-slate-500 font-mono uppercase mb-0.5">
                  {language === 'zh' ? '湿凝成团系数' : 'Moisture Stickiness'}
                </span>
                <span className="text-lg font-bold font-mono text-amber-400">
                  {weatherFactor > 60 ? (language === 'zh' ? '重阻强 ⚠️' : 'High Clumping') : (language === 'zh' ? '干燥蓬松' : 'Dry & Fluffy')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tree Species Density (SVG Donut Chart) */}
        <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 shadow-xl">
          <h4 className="font-sans font-semibold text-slate-200 border-b border-slate-800 pb-2 mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BarChart2 className="h-4.5 w-4.5 text-orange-400" />
              {language === 'zh' ? '收集落叶树种样品占比分析' : 'Species Analytical Composition'}
            </span>
          </h4>

          {/* SVG Pie Representation */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* The SVG Circle Pie Chart */}
            <div className="sm:col-span-6 flex justify-center py-2 relative">
              <svg width="120" height="120" viewBox="0 0 100 100" className="rotate-[-90deg]">
                {/* Gingko 45% (Yellow) */}
                <circle cx="50" cy="50" r="35" fill="transparent" stroke="#F59E0B" strokeWidth="18" strokeDasharray="123.7 219.9" strokeDashoffset="0" />
                {/* Platanus 25% (Brown) */}
                <circle cx="50" cy="50" r="35" fill="transparent" stroke="#78350F" strokeWidth="18" strokeDasharray="68.7 219.9" strokeDashoffset="-123.7" />
                {/* Maple 20% (Red) */}
                <circle cx="50" cy="50" r="35" fill="transparent" stroke="#EF4444" strokeWidth="18" strokeDasharray="55.0 219.9" strokeDashoffset="-192.4" />
                {/* Oak 10% (Purplish Purple) */}
                <circle cx="50" cy="50" r="35" fill="transparent" stroke="#A855F7" strokeWidth="18" strokeDasharray="27.5 219.9" strokeDashoffset="-247.4" />
                
                {/* Center hole to make it a donut */}
                <circle cx="50" cy="50" r="26" fill="#0f172a" />
              </svg>
              
              <div className="absolute inset-x-0 inset-y-0 flex flex-col justify-center items-center pointer-events-none text-center">
                <span className="text-xl font-bold font-mono text-slate-100">4</span>
                <span className="text-[8px] uppercase text-slate-500 tracking-wider font-mono">Tree Species</span>
              </div>
            </div>

            {/* Labels description */}
            <div className="sm:col-span-6 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded bg-amber-500 shrink-0" />
                  <span className="text-slate-300">{language === 'zh' ? '金丝银杏 (Ginkgo)' : 'Ginkgo'}</span>
                </span>
                <span className="text-slate-100 font-bold">45%</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded bg-orange-850 shrink-0" style={{ backgroundColor: '#78350F' }} />
                  <span className="text-slate-300">{language === 'zh' ? '法国梧桐 (Platanus)' : 'Platanus'}</span>
                </span>
                <span className="text-slate-100 font-bold">25%</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded bg-red-500 shrink-0" />
                  <span className="text-slate-300">{language === 'zh' ? '红叶三角枫 (Maple)' : 'Maple'}</span>
                </span>
                <span className="text-slate-100 font-bold">20%</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center space-x-2">
                  <span className="h-2.5 w-2.5 rounded bg-purple-500 shrink-0" />
                  <span className="text-slate-300">{language === 'zh' ? '麻栋橡树 (Oak)' : 'Oak'}</span>
                </span>
                <span className="text-slate-100 font-bold">10%</span>
              </div>
            </div>
          </div>
          
          <div className="mt-3.5 pt-3 border-t border-slate-800 text-[11px] leading-relaxed text-slate-400">
            🌳 {language === 'zh' 
              ? '自然资源洞察：含有高纤维的梧桐和银杏叶最适合制浆打成粗质包装袋，而柔嫩的枫叶提取叶脉后常做精致书签和艺术再造杯垫。' 
              : 'Recycling note: Platanus and Ginkgo leaf fibers have higher cellulose content, superior for high-strength paper bags.'}
          </div>
        </div>

        {/* Dynamic Area Trend Line Chart (Inline SVG) */}
        <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 shadow-xl">
          <h4 className="font-sans font-semibold text-slate-200 border-b border-slate-800 pb-2 mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />
              {language === 'zh' ? '每周累计叶重采收趋步图' : 'Collection Weight Accumulation Curve'}
            </span>
            <span className="text-[10px] font-mono text-slate-400">Week 1 - 5</span>
          </h4>

          {/* SVG line graph */}
          <div className="relative pt-2">
            <svg viewBox="0 0 400 120" width="100%" height="90" className="overflow-visible">
              {/* Chart Grid Lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="60" x2="400" y2="60" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="100" x2="400" y2="100" stroke="#1e293b" strokeWidth="1" />

              {/* Area path (Week 1: 1.2kg, Week 2: 2.1kg, Week 3: 4.8kg, Week 4: 7.2kg, Week 5: 9.8kg) */}
              <path
                d="M 10 110 L 10 100 Q 100 80 180 50 T 290 35 L 390 10 L 390 110 Z"
                fill="url(#emeraldGradient)"
                opacity="0.15"
              />

              {/* Line path */}
              <path
                d="M 10 100 Q 100 80 180 50 T 290 35 L 390 10"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Data circles & labels */}
              <circle cx="10" cy="100" r="4.5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="180" cy="50" r="4.5" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="390" cy="10" r="5" fill="#34d399" stroke="#0f172a" strokeWidth="2" />

              <text x="18" y="103" fill="#94a3b8" fontSize="9" fontFamily="monospace">W1: 1.2kg</text>
              <text x="190" y="53" fill="#94a3b8" fontSize="9" fontFamily="monospace">W3: 4.8kg</text>
              <text x="325" y="15" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">W5: 9.8kg 🚀</text>

              {/* Gradient definition */}
              <defs>
                <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-3">
            <span>🍁 {language === 'zh' ? '初秋低落叶期' : 'First drop'}</span>
            <span>🍂 {language === 'zh' ? '极高落物季' : 'Gale peak harvest'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
