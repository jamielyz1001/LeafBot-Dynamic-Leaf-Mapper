/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, 
  Flame, 
  Zap, 
  HelpCircle, 
  FileText, 
  ShoppingBag, 
  Package, 
  RefreshCw, 
  Scissors, 
  Sparkles, 
  Settings, 
  ShieldCheck, 
  Cpu, 
  Scale, 
  AlertTriangle, 
  Heart,
  ChevronRight,
  Sun,
  Eye,
  Activity,
  Layers,
  ArrowRightLeft
} from 'lucide-react';
import { Language, TransformStep } from '../types';

interface MaterialTransformationProps {
  language: Language;
}

interface PackagingSpecimen {
  id: string;
  nameZh: string;
  nameEn: string;
  tagZh: string;
  tagEn: string;
  descZh: string;
  descEn: string;
  leafRatio: number;
  starchRatio: number;
  addedPulpRatio: number;
  costZh: string;
  costEn: string;
  strengthZh: string;
  strengthEn: string;
  waterproofScore: number; // 1 to 5
  compostDays: number;
  tactileZh: string;
  tactileEn: string;
  blueprintZh: string[];
  blueprintEn: string[];
}

export default function MaterialTransformation({ language }: MaterialTransformationProps) {
  // SubTab state to isolate 'lab' versus 'robot_material'
  const [subTab, setSubTab] = useState<'pulp_lab' | 'robot_design'>('pulp_lab');
  const [specimenViewMode, setSpecimenViewMode] = useState<'specs' | 'finished' | 'exploded'>('finished');
  
  // ---------------- STEP LAB STATES ----------------
  const [activeStep, setActiveStep] = useState<TransformStep>('clean');
  const [cleanProgress, setCleanProgress] = useState<number>(0);
  const [dryTemperature, setDryTemperature] = useState<number>(30); // degrees C
  const [moistureValue, setMoistureValue] = useState<number>(85); // %
  const [crushCount, setCrushCount] = useState<number>(0);
  const [leafFiberPercent, setLeafFiberPercent] = useState<number>(70);
  const [binderType, setBinderType] = useState<'starch' | 'scrap-paper' | 'none'>('starch');
  const [selectedProduct, setSelectedProduct] = useState<'paper' | 'bag' | 'box'>('box');
  const [moldingComplete, setMoldingComplete] = useState<boolean>(false);
  const [moldAnimating, setMoldAnimating] = useState<boolean>(false);

  // ---------------- PACAKGING SPECIMENS DATA ----------------
  const specimens: PackagingSpecimen[] = [
    {
      id: 'box-pack',
      nameZh: '大零号湾科创快递折叠硬盒',
      nameEn: 'Grand Zero Bay Express Folding Carton',
      tagZh: '最抗变形且轻便',
      tagEn: 'Optimal Stiffness & Light',
      descZh: '专为高密流转设计的特种环保缓冲箱。利用法国梧桐（Platanus）粗壮强韧长纤维，配合淀粉糊化极高压压制，具备优异的抗拉强度与内部防震缓冲垫性能。',
      descEn: 'Heavyweight transit storage folding carton made with robust Platanus leaf long fiber pulp, pressed with organic potato starch. Features excellent stack-bearing values.',
      leafRatio: 75,
      starchRatio: 15,
      addedPulpRatio: 10,
      costZh: '约 0.45 元 / 个',
      costEn: '~$0.06 USD / unit',
      strengthZh: '超高刚性/抗折弯 (8.5 MPa)',
      strengthEn: 'High Stiffness/Bursting (8.5 MPa)',
      waterproofScore: 4,
      compostDays: 45,
      tactileZh: '表面自带粗粝法桐微斑，触感类似有机草本卡纸',
      tactileEn: 'Specially structured, earthy look, warm organic touch',
      blueprintZh: [
        '落叶预磨成1-2mm微细纤维',
        '注入100°C高纯碱温煮提取长股粗纤维',
        '加入15%淀粉乳化胶浆增强粘性与内聚力',
        '2.5MPa高压液态冷凝抽真空多维脱水',
        '压印「LeafBot Eco-Design」仿生质感防滑槽'
      ],
      blueprintEn: [
        'Pre-shred leaves into 1-2mm micro-fibers',
        'Soda boil at 100°C for cellulose refinement',
        'Blend 15% potato starch binder to seal microscopic air caps',
        '2.5MPa pneumatic compression and vacuum dehydration',
        'Emboss slipcheck ribs with LeafBot badge design'
      ]
    },
    {
      id: 'maker-bag',
      nameZh: '交大师生文创剑麻混制精品袋',
      nameEn: 'SJTU Sisal-Blending Boutique Bag',
      tagZh: '韧性拉伸抗撕裂',
      tagEn: 'High Tensile Tear-Resistance',
      descZh: '结合了校内搜集的银杏落叶浆以及外挂剑麻扫刷在磨耗中排掉的多余天然纤维。韧性极高，色泽呈现温暖的金黄秋色，伴有清淡天然树脂草香。',
      descEn: 'Artistic golden shopping bag blending raw Ginkgo leaf pulps and natural sisal sweepings. High elasticity and robust shoulder carrying indexes with gorgeous visual warmth.',
      leafRatio: 65,
      starchRatio: 20,
      addedPulpRatio: 15,
      costZh: '约 0.62 元 / 个',
      costEn: '~$0.09 USD / unit',
      strengthZh: '拉伸韧性极佳 / 承重 6s 千克无断裂',
      strengthEn: 'Superb Tensile / Holds up to 6.5kg dynamically',
      waterproofScore: 3,
      compostDays: 30,
      tactileZh: '微绒面，磨砂半透光，带有银杏脉络树纹',
      tactileEn: 'Slightly fuzzy matte velvet, transilluminant Ginkgo veins',
      blueprintZh: [
        '银杏叶温和碱浸脱硫脱色获得柔和纸浆',
        '拌入20%防潮植物性树脂，以增强雨天提拎刚度',
        '加入高韧剑麻余线，形成多维立体编织抗拉网络',
        '精细抄纸网框捞洗自然烘干',
        '通过可降解棉线装配可拆提手'
      ],
      blueprintEn: [
        'Gentle alkaline bath to obtain golden Ginkgo cellulose pulp',
        'Mix 20% plant-based hydrophobic resin for rain resistance',
        'Combine sisal long hairs into a multi-directional mesh network',
        'Fine frame layout screening and warm horizontal air drying',
        'Install handles using soft compostable hemp twine thread'
      ]
    },
    {
      id: 'cup-eco',
      nameZh: '古藤园绿植生物卡纸花盆/育苗杯',
      nameEn: 'Ancient Garden Plant Nursery Eco-Pot',
      tagZh: '100%原样完全入土降解',
      tagEn: 'Direct Composting in Soil',
      descZh: '针对园林绿化培育打造的微孔纸浆杯。利用橡树和枫叶厚重短纤维模塑而成。无需脱去泥土，可将植物连杯直接植入泥地，杯体退化化身肥料。',
      descEn: 'Micro-porous botanical starter pot for urban gardening. Formed from dense raw oak & maple leaves. Allows planting directly into soil without removing the pot.',
      leafRatio: 90,
      starchRatio: 10,
      addedPulpRatio: 0,
      costZh: '约 0.18 元 / 个',
      costEn: '~$0.02 USD / unit',
      strengthZh: '中等抗剪切，长期浸水可自我软化化肥',
      strengthEn: 'Sufficient dry strength, slowly softens when watered',
      waterproofScore: 2,
      compostDays: 14,
      tactileZh: '质地朴拙类似未漂白厚纸板，表面多透气孔',
      tactileEn: 'Earthy unbleached texture, high-porosity layout',
      blueprintZh: [
        '多树种落叶不分类轻度过筛洗净',
        '无需强化学助剂，温和微压加热调和成稠浆',
        '调配极少量天然木质素用于成型固化',
        '倒入对称微型花盆漏模直接高压吸拔干结',
        '微孔结构可供植物须根自然穿透呼吸'
      ],
      blueprintEn: [
        'Rough stream of oak and maple mixed collection with basic rinse',
        'Gentle mash without strong chemicals to yield thick fibrous slurry',
        'Add raw plant lignin to maintain structural hold',
        'Pour into flowerpot molds and dry under gentle thermal flow',
        'Creates highly breathable mesh for healthy root penetration'
      ]
    }
  ];

  const [activeSpecimenId, setActiveSpecimenId] = useState<string>('box-pack');
  const selectedSpecimen = specimens.find(s => s.id === activeSpecimenId) || specimens[0];

  // ---------------- ROBOT MASTER MATERIAL DECISIONS ----------------
  // Interactive Simulator for Robot Material selection
  const [shellMaterial, setShellMaterial] = useState<'recycled-pp' | 'pla-regular' | 'flax-composite'>('recycled-pp');
  const [fastenerChoice, setFastenerChoice] = useState<'standard-m3' | 'custom-glue'>('standard-m3');
  const [internalFrame, setInternalFrame] = useState<'recycled-alum' | 'carbon-fancy'>('recycled-alum');
  const [treadsMaterial, setTreadsMaterial] = useState<'recycled-rubber' | 'virgin-pvc'>('recycled-rubber');

  // Calculates feedback indicators based on the 4 selections of the Robot Material
  const computeRobotSystemScore = () => {
    let priceScore = 80;        // out of 100. Lower is cheaper/better.
    let weatherScore = 85;      // out of 100. Outdoor survivability.
    let greenScore = 75;        // out of 100. Ultimate cycle index.
    let repairScore = 80;       // out of 100. Fast swap index.
    let vibrationScore = 75;    // out of 100. Shock performance.

    // Shell impacts
    if (shellMaterial === 'recycled-pp') {
      greenScore += 10;
      weatherScore += 10;
      priceScore -= 5; // affordable
      repairScore += 10;
    } else if (shellMaterial === 'pla-regular') {
      greenScore += 15;
      weatherScore -= 30; // VERY low weather proofing, deforms in hot summer
      priceScore -= 10; // cheap
      repairScore += 2;
    } else if (shellMaterial === 'flax-composite') {
      greenScore += 20;
      weatherScore += 0;
      priceScore += 15; // premium cost
      vibrationScore += 20; // superior damping
      repairScore -= 5;
    }

    // Fasteners impacts
    if (fastenerChoice === 'standard-m3') {
      repairScore += 15;
      priceScore -= 5;
    } else {
      repairScore -= 40; // Glued together cannot be repaired! Critical failure!
      greenScore -= 20;  // Contaminated plastics make recycling impossible.
      priceScore += 10;
    }

    // Skeleton Frame impacts
    if (internalFrame === 'recycled-alum') {
      priceScore -= 10; // affordable
      greenScore += 10;
      repairScore += 5;
    } else {
      priceScore += 30; // Carbon fiber is insanely expensive for low-speed sweeping
      greenScore -= 25; // Carbon fiber is very hard to recycle
      weightReductionEffect = true;
    }

    // Tires impacts
    if (treadsMaterial === 'recycled-rubber') {
      greenScore += 10;
      weatherScore += 10;
    } else {
      greenScore -= 15; // Virgin PVC has microplastic sheds
      weatherScore -= 5;
      priceScore -= 5;
    }

    return {
      price: Math.max(20, Math.min(100, priceScore)),
      weather: Math.max(10, Math.min(100, weatherScore)),
      green: Math.max(10, Math.min(100, greenScore)),
      repair: Math.max(10, Math.min(100, repairScore)),
      vibration: Math.max(10, Math.min(100, vibrationScore))
    };
  };

  let weightReductionEffect = false;
  const sysScore = computeRobotSystemScore();

  // Handle experimental actions in step lab
  const handleWashTap = () => {
    if (cleanProgress >= 100) return;
    setCleanProgress((prev) => Math.min(100, prev + 25));
  };

  const handleDrySliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const temp = Number(e.target.value);
    setDryTemperature(temp);
    const calcMoisture = Math.max(5, Math.round(85 - ((temp - 15) * 1.15)));
    setMoistureValue(calcMoisture);
  };

  const handleCrushClick = () => {
    if (crushCount >= 8) return;
    setCrushCount((prev) => prev + 1);
  };

  const triggerMoldingCompress = () => {
    setMoldAnimating(true);
    setMoldingComplete(false);
    setTimeout(() => {
      setMoldAnimating(false);
      setMoldingComplete(true);
    }, 1800);
  };

  const handleResetLab = () => {
    setActiveStep('clean');
    setCleanProgress(0);
    setDryTemperature(30);
    setMoistureValue(85);
    setCrushCount(0);
    setMoldingComplete(false);
  };

  const getSimulatedPulpStrength = () => {
    let baseScore = 150;
    if (binderType === 'scrap-paper') baseScore += 50;
    if (binderType === 'starch') baseScore += 30;
    const leafImpact = (100 - leafFiberPercent) * 1.2;
    const finalScore = baseScore + leafImpact;
    if (finalScore > 210) return language === 'zh' ? '拉伸力：极佳 (High Tensile) 👍' : 'High Tensile';
    if (finalScore >= 160) return language === 'zh' ? '中等韧度 (Medium Standard)' : 'Medium Standard';
    return language === 'zh' ? '易脆脆弱 (Soft/Fragile)' : 'Soft/Fragile';
  };

  return (
    <div className="space-y-8" id="transformation-lab-panel">
      
      {/* Interactive Hub Selector tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 border border-slate-800 p-3 rounded-2xl gap-3">
        <div>
          <span className="text-[10px] uppercase font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-900/40 px-2.5 py-0.5 rounded-full font-bold">
            {language === 'zh' ? '材料科学与循环工业设计舱' : 'Material Circular Science Engineering'}
          </span>
          <h3 className="text-base sm:text-lg font-display font-bold text-slate-100 mt-1 flex items-center gap-2">
            <RefreshCw className="h-4.5 w-4.5 text-emerald-400 animate-spin-slow" />
            {language === 'zh' ? '「从落叶到包装」绿色材料全寿命决策工坊' : 'Recycling Materials & Robot Design Studio'}
          </h3>
        </div>

        {/* Binary Tab controls */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 w-full sm:w-auto shadow-inner">
          <button
            onClick={() => setSubTab('pulp_lab')}
            className={`flex-1 sm:flex-initial px-4 py-2 text-xs rounded-lg transition-all font-sans font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              subTab === 'pulp_lab'
                ? 'bg-emerald-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            {language === 'zh' ? 'A. 落叶制浆与包装样品室' : 'A. Leaf Recycling & Packaging Lab'}
          </button>
          
          <button
            onClick={() => setSubTab('robot_design')}
            className={`flex-1 sm:flex-initial px-4 py-2 text-xs rounded-lg transition-all font-sans font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
              subTab === 'robot_design'
                ? 'bg-rose-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            {language === 'zh' ? 'B. 机器人绿色用材诊断' : 'B. Robot Material Anatomy Diagnostics'}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {subTab === 'pulp_lab' ? (
          /* ========================================================== */
          /* ============= SUB-TAB A: FIBER RECYCLING & PACKAGING LAB ============= */
          /* ========================================================== */
          <motion.div 
            key="pulp_lab_view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            
            {/* Interactive Pulp Maker Console */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between" id="lab-workbench">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4 mb-5">
                  <div>
                    <h4 className="font-display font-bold text-slate-100 flex items-center gap-1.5 text-base">
                      <RefreshCw className="h-4.5 w-4.5 text-emerald-400" />
                      {language === 'zh' ? 'Leaf-Alchemy 烘磨成浆实验装置' : 'Leaf-Alchemy Leaf to Pulp Interactive Unit'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {language === 'zh' ? '动手模拟清洗、脱水、粉碎到按比添加天然材料压模定型的完整工艺' : 'Simulate custom fiber recipes by washing, dehydrating, grind-forming & molding eco-pulp.'}
                    </p>
                  </div>

                  <button
                    onClick={handleResetLab}
                    className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-mono font-medium text-slate-300 transition-all cursor-pointer flex items-center gap-1 border border-slate-700"
                    id="btn-re-lab"
                  >
                    <RefreshCw className="h-3 w-3" />
                    {language === 'zh' ? '洗涤重置' : 'Reset Equipment'}
                  </button>
                </div>

                {/* Experimental Steps Progress Buttons */}
                <div className="grid grid-cols-5 gap-1.5 mb-5 select-none" id="lab-wizard">
                  {(['clean', 'dry', 'crush', 'pulp', 'mold'] as TransformStep[]).map((step, idx) => {
                    const titlesZh = { clean: '1.洗涤', dry: '2.烘干', crush: '3.粉碎', pulp: '4.配浆', mold: '5.极压' };
                    const titlesEn = { clean: '1.Wash', dry: '2.Dry', crush: '3.Grind', pulp: '4.Blend', mold: '5.Mold' };
                    const isActive = activeStep === step;
                    
                    // Allow moving to a step only if basic requirements are satisfied
                    const isDisabled = 
                      (step === 'dry' && cleanProgress < 100) ||
                      (step === 'crush' && moistureValue > 25) ||
                      (step === 'pulp' && crushCount < 8) ||
                      (step === 'mold' && leafFiberPercent <= 0);

                    return (
                      <button
                        key={step}
                        disabled={isDisabled}
                        onClick={() => {
                          setActiveStep(step);
                          if (step === 'mold') setMoldingComplete(false);
                        }}
                        className={`py-2 text-center rounded-lg text-xs font-mono font-bold transition-all border block cursor-pointer ${
                          isActive 
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)] font-extrabold' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900 disabled:opacity-30 disabled:cursor-not-allowed'
                        }`}
                        id={`btn-wizard-${step}`}
                      >
                        <span>{language === 'zh' ? titlesZh[step] : titlesEn[step]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Dynamic Display based on activeStep */}
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-5 min-h-[300px] flex items-center justify-center relative overflow-hidden" id="step-screen-workspace">
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px]" />

                  {/* Clean step content */}
                  {activeStep === 'clean' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 max-w-sm z-10 w-full">
                      <span className="inline-flex h-14 w-14 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 items-center justify-center shadow-lg relative">
                        <Droplet className={`h-7 w-7 ${cleanProgress > 0 && cleanProgress < 100 ? 'animate-bounce' : ''}`} />
                        {cleanProgress > 0 && cleanProgress < 100 && (
                          <span className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-60" />
                        )}
                      </span>
                      
                      <div>
                        <h5 className="font-sans font-bold text-slate-100">{language === 'zh' ? '第 1 步：高压冲浸洗去附着泥砂' : 'Step 1: Water Washing Silt Removal'}</h5>
                        <p className="text-xs text-slate-400 leading-relaxed mt-1">
                          {language === 'zh' 
                            ? '落叶富含杂质尘埃，在进入配比浆液前必须洗去细砂。如果不做冲洗，残存二氧化硅杂质会严重脆化纸张机械拉力。' 
                            : 'Fallen road foliage gathers dust grit. Thoroughly wash surface particulates to avoid localized fiber fracture in packaging paper sheets.'}
                        </p>
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1.5">
                        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
                            style={{ width: `${cleanProgress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] font-mono text-slate-500">
                          <span>{language === 'zh' ? `泥砂残留度: ${100 - cleanProgress}%` : `Grit Dirt: ${100 - cleanProgress}%`}</span>
                          <span>{cleanProgress === 100 ? (language === 'zh' ? '清洗净空！✨' : '100% Silt Free! ✨') : (language === 'zh' ? '冲洗中' : 'Washing...')}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleWashTap}
                        className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-sans font-bold text-xs rounded-xl shadow-lg transition-all transform hover:scale-102 flex items-center justify-center gap-1.5 cursor-pointer"
                        id="btn-wash-leaves"
                      >
                        <Droplet className="h-4 w-4 text-cyan-200 animate-pulse" />
                        {cleanProgress === 100 
                          ? (language === 'zh' ? '大零号湾首阶段清理完成，进入第 2 步' : 'Clearing complete! Proceed') 
                          : (language === 'zh' ? '启动脉冲喷射清洗 💧 (点击冲刷)' : 'Trigger Spray Wash 💧 (Click to wash)')}
                      </button>
                      
                      {cleanProgress === 100 && (
                        <button
                          onClick={() => setActiveStep('dry')}
                          className="text-xs text-emerald-400 font-mono underline hover:text-emerald-300 mt-2 block mx-auto cursor-pointer"
                        >
                          {language === 'zh' ? '下一步：加热脱水 ➔' : 'Proceed to Step 2: Thermal Baking ->'}
                        </button>
                      )}
                    </motion.div>
                  )}

                  {/* Dry step content */}
                  {activeStep === 'dry' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 max-w-sm z-10 w-full">
                      <span className="inline-flex h-14 w-14 rounded-full bg-amber-950/80 border border-amber-850/40 text-amber-500 items-center justify-center shadow-lg">
                        <Flame className={`h-7 w-7 ${dryTemperature > 60 ? 'animate-pulse text-red-400' : ''}`} />
                      </span>

                      <div>
                        <h5 className="font-sans font-bold text-slate-100">{language === 'zh' ? '第 2 步：恒温烘焙干燥脱微水' : 'Step 2: Desiccant Drying Oven'}</h5>
                        <p className="text-xs text-slate-400 leading-relaxed mt-1">
                          {language === 'zh'
                            ? '含水多会导致碾叶轮在绞切时黏糊卡住。必须让水分低到 10% 以下，才能使叶片纤维脆化适口，从而能够粉碎得极度碎裂。'
                            : 'Shredding raw damp leaves clogs cutter rollers. Adjust temperature to dry leaves until moisture drops under 10%.'}
                        </p>
                      </div>

                      {/* Slider Control */}
                      <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-2 text-left">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-400">{language === 'zh' ? '微电脑箱内恒温设定' : 'Thermostatic Settings'}</span>
                          <span className="text-amber-400 font-bold">{dryTemperature}°C</span>
                        </div>
                        <input
                          type="range"
                          min="15"
                          max="95"
                          value={dryTemperature}
                          onChange={handleDrySliderChange}
                          className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                      </div>

                      {/* Dual Moisture Counters */}
                      <div className="grid grid-cols-2 gap-3 bg-slate-900 border border-slate-800 p-3 rounded-xl">
                        <div className="text-left font-mono">
                          <span className="block text-[8px] text-slate-500 uppercase">{language === 'zh' ? '叶体水分子比率' : 'Leaf Moisture'}</span>
                          <span className={`text-lg font-bold ${moistureValue < 10 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {moistureValue}%
                          </span>
                        </div>
                        <div className="text-left font-mono">
                          <span className="block text-[8px] text-slate-500 uppercase">{language === 'zh' ? '物理纤维干爽度' : 'Brittle Rating'}</span>
                          <span className="text-[11px] text-slate-350">
                            {moistureValue > 45 
                              ? (language === 'zh' ? '潮湿强韧卡轮' : 'Tender / Clumpy') 
                              : moistureValue > 10 
                                ? (language === 'zh' ? '绵软未熟化' : 'Soft rubbery') 
                                : (language === 'zh' ? '干裂酥脆！✨ 可磨' : 'Bone Dry & Brittle! ✨')}
                          </span>
                        </div>
                      </div>

                      {moistureValue <= 10 ? (
                        <button
                          onClick={() => setActiveStep('crush')}
                          className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-sans font-bold text-xs rounded-xl shadow-lg transition-all"
                        >
                          {language === 'zh' ? '完美烘干！前往第 3 步粉碎 ➔' : 'Drying complete! Proceed to Shredding ->'}
                        </button>
                      ) : (
                        <div className="text-[10px] text-slate-500 font-mono text-center">
                          ⚠️ {language === 'zh' ? '请滑动拉高烘焙温控设置以蒸发饱和水汽' : 'Move temp handle higher to desiccate excess moisture'}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Crush step content */}
                  {activeStep === 'crush' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 max-w-sm z-10 w-full">
                      <span className="inline-flex h-14 w-14 rounded-full bg-yellow-950/80 border border-yellow-850/40 text-yellow-400 items-center justify-center shadow-lg">
                        <Scissors className={`h-7 w-7 ${crushCount > 0 && crushCount < 8 ? 'animate-spin text-yellow-300' : ''}`} />
                      </span>

                      <div>
                        <h5 className="font-sans font-bold text-slate-100">{language === 'zh' ? '第 3 步：物理高频微切碾成毛粉' : 'Step 3: Rotational Cutter Milling'}</h5>
                        <p className="text-xs text-slate-400 leading-relaxed mt-1">
                          {language === 'zh'
                            ? '将脆化叶子高速旋转锤击粉碎成 0.5 - 2 毫米细密微粒，暴露出极多天然木质素结合端口。点击按钮进行高频粉碎锤打。'
                            : 'Click button to trigger leaf hammer-mills to crush raw dried crisp bits into high-lignin fibers.'}
                        </p>
                      </div>

                      {/* Visual indicator of shred dots */}
                      <div className="flex justify-center items-center gap-1.5 bg-slate-900 border border-slate-800 p-3 rounded-xl">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div 
                            key={i}
                            className={`h-3 w-3 rounded-full transition-all duration-300 ${
                              i < crushCount 
                                ? 'bg-amber-600 scale-75 rotate-45' 
                                : 'bg-slate-800 border border-yellow-500/20'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        onClick={handleCrushClick}
                        disabled={crushCount >= 8}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 hover:shadow-cyan-500/10 text-white font-sans font-bold text-xs rounded-xl shadow-lg transition-all disabled:opacity-45"
                      >
                        {crushCount >= 8 
                          ? (language === 'zh' ? '全部碾成木纤维细尘！' : 'Leaf fiber mesh completed!') 
                          : (language === 'zh' ? `启动高频钢盘对碾 (${crushCount}/8 点击)` : `Hammer-Mill Shredder (${crushCount}/8)`)}
                      </button>

                      {crushCount >= 8 && (
                        <button
                          onClick={() => setActiveStep('pulp')}
                          className="text-xs text-emerald-400 font-mono underline hover:text-emerald-300 mt-1 block mx-auto cursor-pointer"
                        >
                          {language === 'zh' ? '主料已成，去调配添加物配方 ➔' : 'Fiber Ready! Let\'s Blend ingredients ->'}
                        </button>
                      )}
                    </motion.div>
                  )}

                  {/* Pulp step content */}
                  {activeStep === 'pulp' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 max-w-sm z-10 w-full text-xs">
                      <div>
                        <h5 className="font-sans font-bold text-slate-100 text-sm">{language === 'zh' ? '第 4 步：纤维及淀粉和黏比调浆' : 'Step 4: Plant Binder Formulating Ratio'}</h5>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                          {language === 'zh' 
                            ? '纯落叶因木质素退化失去拉伸拉力，必须按照科学配比加入“可食用淀粉胶浆（做骨架胶连）”或者“回收箱板废纸浆”，否则极易干裂散落：' 
                            : 'Raw short botanical fiber easily tears when dry. Mix binding cellulose agents to optimize outer casing stretch integrity:'}
                        </p>
                      </div>

                      <div className="bg-slate-900 border border-slate-850 p-3.5 rounded-xl space-y-3.5 text-left">
                        {/* Leaf ratio slide */}
                        <div>
                          <div className="flex justify-between items-center text-[10px] font-mono text-slate-300">
                            <span>{language === 'zh' ? '落叶磨碎纯正纤维比重' : 'Leaf Raw Fiber %'}</span>
                            <span className="font-bold text-yellow-400">{leafFiberPercent}%</span>
                          </div>
                          <input
                            type="range"
                            min="40"
                            max="90"
                            value={leafFiberPercent}
                            onChange={(e) => setLeafFiberPercent(Number(e.target.value))}
                            className="w-full h-1 bg-slate-850 rounded appearance-none cursor-pointer accent-yellow-400"
                          />
                        </div>

                        {/* Starch / cardboard additive choice */}
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">
                            {language === 'zh' ? '防干裂柔和粘合黏度粘剂' : 'Active Organic Binder Matrix'}
                          </label>
                          <div className="grid grid-cols-3 gap-1.5 font-mono">
                            <button
                              onClick={() => setBinderType('starch')}
                              className={`text-[9px] py-1 rounded transition-all cursor-pointer ${
                                binderType === 'starch' 
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 font-extrabold' 
                                  : 'bg-slate-950 border border-slate-800 text-slate-500 hover:bg-slate-900'
                              }`}
                            >
                              {language === 'zh' ? '白薯天然淀粉' : 'Potato Starch'}
                            </button>
                            <button
                              onClick={() => setBinderType('scrap-paper')}
                              className={`text-[9px] py-1 rounded transition-all cursor-pointer ${
                                binderType === 'scrap-paper' 
                                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-extrabold' 
                                  : 'bg-slate-950 border border-slate-800 text-slate-500 hover:bg-slate-900'
                              }`}
                            >
                              {language === 'zh' ? '回收快递卡纸浆' : 'scrap Carton'}
                            </button>
                            <button
                              onClick={() => setBinderType('none')}
                              className={`text-[9px] py-1 rounded transition-all cursor-pointer ${
                                binderType === 'none' 
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 font-extrabold' 
                                  : 'bg-slate-950 border border-slate-800 text-slate-500 hover:bg-slate-900'
                              }`}
                            >
                              {language === 'zh' ? '无配方(易碎)' : 'Pure Raw Leaf'}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Display estimated pulp indicators */}
                      <div className="bg-slate-900 px-3 py-2.5 rounded-lg border border-slate-805 flex justify-between font-mono items-center">
                        <span className="text-slate-500 text-[10px]">{language === 'zh' ? '配方物理拉抗拉断应力预测' : 'Estimated Kraft Tensile Value'}</span>
                        <span className="text-emerald-400 text-xs font-bold">{getSimulatedPulpStrength()}</span>
                      </div>

                      <button
                        onClick={() => setActiveStep('mold')}
                        className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-sans font-bold text-xs rounded-xl shadow-lg transition-all"
                      >
                        {language === 'zh' ? '配比完毕！去极高模压硬化箱 ➔' : 'Recipe Blend locked! Go to Molding Press ->'}
                      </button>
                    </motion.div>
                  )}

                  {/* Mold step content */}
                  {activeStep === 'mold' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 max-w-sm z-10 w-full">
                      <div>
                        <h5 className="font-sans font-bold text-slate-100 text-sm">{language === 'zh' ? '第 5 步：超液压真空泵抽湿定型' : 'Step 5: Hydraulic Stamping Block'}</h5>
                        <p className="text-xs text-slate-405 leading-relaxed mt-1">
                          {language === 'zh' 
                            ? '将混合配料的草木泥浆倒入液压箱，选择要成型的实机样件形状：' 
                            : 'Flush out slurry onto the micro-porous screen. Select your eco-product design structure template:'}
                        </p>
                      </div>

                      {/* Select target shapes */}
                      <div className="grid grid-cols-3 gap-2 font-sans font-bold text-xs">
                        <button
                          onClick={() => { setSelectedProduct('paper'); setMoldingComplete(false); }}
                          className={`p-2.5 border rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            selectedProduct === 'paper' 
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850'
                          }`}
                        >
                          <FileText className="h-5 w-5 text-amber-400" />
                          <span>{language === 'zh' ? '特质手工艺画纸' : 'Artistic Paper'}</span>
                        </button>
                        <button
                          onClick={() => { setSelectedProduct('bag'); setMoldingComplete(false); }}
                          className={`p-2.5 border rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            selectedProduct === 'bag' 
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850'
                          }`}
                        >
                          <ShoppingBag className="h-5 w-5 text-cyan-400" />
                          <span>{language === 'zh' ? '精品文创手提袋' : 'Shopper Bag'}</span>
                        </button>
                        <button
                          onClick={() => { setSelectedProduct('box'); setMoldingComplete(false); }}
                          className={`p-2.5 border rounded-lg flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            selectedProduct === 'box' 
                              ? 'bg-purple-500/20 text-purple-300 border-purple-500/50' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850'
                          }`}
                        >
                          <Package className="h-5 w-5 text-purple-400" />
                          <span>{language === 'zh' ? '缓冲快递折叠盒' : 'Transit Carton'}</span>
                        </button>
                      </div>

                      {/* Compression Stamp Action Animation */}
                      {moldAnimating ? (
                        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 relative overflow-hidden flex flex-col items-center justify-center">
                          <motion.div 
                            initial={{ y: -25 }} 
                            animate={{ y: [ -25, 0, -25 ] }} 
                            transition={{ repeat: Infinity, duration: 0.9 }}
                            className="h-3.5 w-32 bg-rose-600 border border-rose-500 rounded-sm mb-3 flex items-center justify-center font-mono text-[8px] text-white"
                          >
                            ⚠️ HYDRAULIC FORCE ACTIVE
                          </motion.div>
                          <div className="h-7 w-24 bg-emerald-950 border border-emerald-500 rounded flex justify-center items-center text-[9px] text-emerald-400 font-mono animate-pulse">
                            {language === 'zh' ? '正在脱水排气印花...' : 'Extracting moisture...'}
                          </div>
                        </div>
                      ) : moldingComplete ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="bg-emerald-950/40 border-2 border-emerald-500/80 p-3.5 rounded-xl text-center space-y-1"
                        >
                          <div className="flex justify-center text-yellow-400">
                            <Sparkles className="h-6 w-6 animate-spin-slow" />
                          </div>
                          <p className="font-bold text-slate-100 text-xs">
                            {language === 'zh' ? '🎉 100%可降解实物包装出炉！' : '🎉 Sustainable Product Casting Succeeded!'}
                          </p>
                          <p className="text-[11px] text-slate-350 leading-relaxed text-center">
                            {selectedProduct === 'paper' && (language === 'zh' ? '你配成并压印了一大张[粗粝法国梧桐特质抗磨画幅纸]，高渗透率适合传统水彩创作。' : 'Spun fine unbleached Platanus coarse sketching canvas paper.')}
                            {selectedProduct === 'bag' && (language === 'zh' ? '你合成了[金丝银杏-高承载剑麻环保文创伴手袋]，自然枯落叶本褐色散发出清雅香。' : 'Formed beautiful golden autumn-tinged shopkeeper bags with sisal-bound fibers.')}
                            {selectedProduct === 'box' && (language === 'zh' ? '你印制了[大零号湾科创落叶淀粉复合防撞快递打折箱]，完全替代不可降解发泡塑料。' : 'Cast composite heavy-duty cardboard boxes, substituting EPS foam perfectly.')}
                          </p>
                        </motion.div>
                      ) : (
                        <button
                          onClick={triggerMoldingCompress}
                          className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-sans font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Zap className="h-4 w-4 text-amber-300 animate-pulse" />
                          {language === 'zh' ? '启动液压模具冷压定型 🔨' : 'Trigger Mechanical Cylinder Stamp 🔨'}
                        </button>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Theoretical base info */}
              <div className="mt-4 p-4 bg-slate-950 border border-slate-805 rounded-xl text-xs leading-relaxed text-slate-400 font-sans">
                <span className="font-bold text-slate-200 flex items-center gap-1.5 mb-1.5 uppercase font-display text-[11px] tracking-wide text-amber-400">
                  <Heart className="h-4 w-4" />
                  {language === 'zh' ? '大零号湾科技沙龙提示：为什么不建议漂白落叶？' : 'Core Design Tip: Why avoid chemical bleaching of fallen leaves'}
                </span>
                {language === 'zh' ? (
                  <p>
                    很多学生项目试图将黑黄的落叶用双氧水、氯漂白成纯白。我们主张“保留落叶真本色”。
                    漂白落叶会消耗大量强酸碱强腐蚀溶剂，破坏周围土壤生命，得不偿失。保持其微黄自带斑斑驳驳的
                    <strong>焦糖原色与颗粒感</strong>，既体现极佳的极简主义，又可直接入泥降解而不引入二次氯根。
                  </p>
                ) : (
                  <p>
                    Attempting to chemically bleach dark organic leaf waste into generic bright white paper requires high acidic and chlorine costs,
                    harming aquatic biology. Retaining the organic <strong>caramel hue and speckled leaf grain textures</strong> celebrates true raw aesthetics
                    and allows worry-free direct soil composting.
                  </p>
                )}
              </div>
            </div>

            {/* Specimen Showcase Cabinet Sideboard */}
            <div className="lg:col-span-5 flex flex-col space-y-5" id="real-samples-showcase">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <span className="text-[9px] uppercase tracking-wider font-mono text-slate-500">
                  {language === 'zh' ? '点击查看实物及配套工艺详情' : 'Interactive Specimen Cabinet'}
                </span>
                <h4 className="font-display font-bold text-slate-200 border-b border-slate-800 pb-3 mb-4 mt-0.5 flex items-center gap-1.5">
                  <ShoppingBag className="h-5 w-5 text-yellow-500" />
                  {language === 'zh' ? '落叶再生物品制样展示箱' : 'Organic Package Specimen Closet'}
                </h4>

                {/* Vertical Cabinet Items Selectors */}
                <div className="space-y-3.5">
                  {specimens.map((spec) => {
                    const isActive = activeSpecimenId === spec.id;
                    return (
                      <button
                        key={spec.id}
                        onClick={() => setActiveSpecimenId(spec.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between cursor-pointer ${
                          isActive 
                            ? 'bg-slate-950 border-emerald-500/80 shadow-md scale-[1.02] ring-1 ring-emerald-500/20' 
                            : 'bg-slate-950/60 border-slate-850 hover:border-slate-800'
                        }`}
                      >
                        {isActive && (
                          <div className="absolute right-0 top-0 h-full w-1.5 bg-emerald-500" />
                        )}
                        <div>
                          <div className="flex items-center justify-between gap-1.5 mb-1.5">
                            <span className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                              {spec.id === 'box-pack' && <Package className="h-4 w-4 text-purple-400" />}
                              {spec.id === 'maker-bag' && <ShoppingBag className="h-4 w-4 text-cyan-400" />}
                              {spec.id === 'cup-eco' && <FileText className="h-4 w-4 text-amber-400" />}
                              {language === 'zh' ? spec.nameZh : spec.nameEn}
                            </span>
                            <span className="text-[8px] bg-slate-900 text-yellow-400 border border-slate-800 px-1 rounded font-mono shrink-0">
                              {spec.leafRatio}% Leaf
                            </span>
                          </div>
                          
                          <p className="text-[10.5px] text-slate-400 leading-relaxed truncate">
                            {language === 'zh' ? spec.descZh : spec.descEn}
                          </p>
                        </div>

                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-900 text-[9px] font-mono text-slate-500">
                          <span className="text-emerald-500 font-semibold">
                            {language === 'zh' ? spec.tagZh : spec.tagEn}
                          </span>
                          <span className="flex items-center gap-0.5">
                            {language === 'zh' ? '查看详情' : 'Specs'} <ChevronRight className="h-3 w-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Expanded Specimen Engineering Specs Sheet (Interactive drawer equivalent) */}
              <div className="bg-slate-900 border border-slate-805 rounded-2xl p-5 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[500px]">
                <div className="absolute top-2 right-2 opacity-5 pointer-events-none text-emerald-400">
                  <Activity className="h-20 w-20" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-800pb-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-1.5 rounded bg-emerald-500 inline-block" />
                      <h5 className="font-display font-bold text-xs text-slate-200 uppercase tracking-wider">
                        {language === 'zh' ? `样品特性与工业装配舱` : `Core Specimen Analyzer`}
                      </h5>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-500 px-2 py-0.5 bg-emerald-950/40 border border-emerald-900/30 rounded-full">
                      {selectedSpecimen.id.toUpperCase()}
                    </span>
                  </div>

                  {/* Interactive Tab Controller for Specimen View */}
                  <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shadow-inner mb-4">
                    <button
                      onClick={() => setSpecimenViewMode('finished')}
                      className={`flex-1 py-1.5 text-[10px] rounded-lg transition-all font-mono font-bold flex items-center justify-center gap-1 cursor-pointer ${
                        specimenViewMode === 'finished'
                          ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      {language === 'zh' ? '成品形态' : 'Finished'}
                    </button>
                    
                    <button
                      onClick={() => setSpecimenViewMode('exploded')}
                      className={`flex-1 py-1.5 text-[10px] rounded-lg transition-all font-mono font-bold flex items-center justify-center gap-1 cursor-pointer ${
                        specimenViewMode === 'exploded'
                          ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      {language === 'zh' ? '成品拆解' : 'Blueprint'}
                    </button>

                    <button
                      onClick={() => setSpecimenViewMode('specs')}
                      className={`flex-1 py-1.5 text-[10px] rounded-lg transition-all font-mono font-bold flex items-center justify-center gap-1 cursor-pointer ${
                        specimenViewMode === 'specs'
                          ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <FileText className="h-3 w-3" />
                      {language === 'zh' ? '成分参数' : 'Specs'}
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {specimenViewMode === 'specs' && (
                    <motion.div
                      key="specs_content"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4 flex-1 flex flex-col justify-between"
                    >
                      <div className="space-y-3 font-mono text-xs text-slate-300">
                        {/* Fabric recipe */}
                        <div className="bg-slate-950 p-2.5 rounded-lg space-y-1.5 border border-slate-850">
                          <span className="text-[9px] text-slate-500 block uppercase font-bold">{language === 'zh' ? '成分比例配方' : 'Ingredients Blend Ratio'}</span>
                          <div className="flex justify-between text-[11px] text-slate-350">
                            <span>🍂 {language === 'zh' ? '落叶大纤维' : 'Leaf fiber'}: <b className="text-amber-400">{selectedSpecimen.leafRatio}%</b></span>
                            <span>🌽 {language === 'zh' ? '食用淀粉' : 'Starch Matrix'}: <b className="text-yellow-400">{selectedSpecimen.starchRatio}%</b></span>
                            <span>📦 {language === 'zh' ? '辅料纸纤维' : 'Cardboard fiber'}: <b className="text-cyan-405">{selectedSpecimen.addedPulpRatio}%</b></span>
                          </div>
                        </div>

                        {/* Mechanical indices strength and compost */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 flex flex-col justify-between">
                            <span className="text-[8px] text-slate-500 block uppercase leading-none mb-1">{language === 'zh' ? '拉伸极限强度' : 'Stiffness Factor'}</span>
                            <span className="text-[11px] font-bold text-slate-100 leading-tight">{language === 'zh' ? selectedSpecimen.strengthZh : selectedSpecimen.strengthEn}</span>
                          </div>
                          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 flex flex-col justify-between">
                            <span className="text-[8px] text-slate-500 block uppercase leading-none mb-1">{language === 'zh' ? '入土退化耗时' : 'Compost Time'}</span>
                            <span className="text-[11px] font-bold text-emerald-450">~{selectedSpecimen.compostDays} {language === 'zh' ? '天完全降解' : 'Days'}</span>
                          </div>
                        </div>

                        {/* Tactile detail */}
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-[10.5px]">
                          <span className="text-[8px] text-slate-500 block uppercase mb-1">{language === 'zh' ? '实体色泽与微观触感' : 'Texture Vibe / Physical Touch'}</span>
                          <span className="text-slate-300 font-sans font-semibold italic block mt-0.5 leading-relaxed">
                            "{language === 'zh' ? selectedSpecimen.tactileZh : selectedSpecimen.tactileEn}"
                          </span>
                        </div>

                        {/* Manufacturing processes */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[9px] text-slate-500 uppercase block font-bold tracking-wider">{language === 'zh' ? '制造加工与装配工艺顺序' : 'Industrial Blueprint Sequence'}</span>
                          <ol className="text-[10px] text-slate-400 list-decimal pl-4.5 space-y-1 font-sans leading-relaxed">
                            {(language === 'zh' ? selectedSpecimen.blueprintZh : selectedSpecimen.blueprintEn).map((bp, i) => (
                              <li key={i}>{bp}</li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {specimenViewMode === 'finished' && (
                    <motion.div
                      key="finished_content"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4 flex-1 flex flex-col justify-center"
                    >
                      {/* Product Visual Container */}
                      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 relative flex flex-col items-center justify-between min-h-[260px] overflow-hidden">
                        {/* Grid watermarker */}
                        <div className="absolute inset-0 bg-[radial-gradient(rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:12px_12px] pointer-events-none" />
                        
                        {/* Header annotation */}
                        <span className="absolute top-2 left-3 text-[9px] font-mono text-emerald-400/80 uppercase tracking-widest block font-bold z-10">
                          {language === 'zh' ? '成品高精形态渲染图' : 'Casted Finished form model'}
                        </span>

                        {/* The SVG Artwork according to specimen selection */}
                        <div className="w-full flex-1 flex items-center justify-center relative mt-4 z-10">
                          {selectedSpecimen.id === 'box-pack' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48 drop-shadow-2xl">
                              <defs>
                                <radialGradient id="box-sh" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#000000" stopOpacity="0.6"/>
                                  <stop offset="100%" stopColor="#000000" stopOpacity="0"/>
                                </radialGradient>
                              </defs>
                              {/* Bottom shadow */}
                              <ellipse cx="200" cy="195" rx="110" ry="12" fill="url(#box-sh)" />
                              
                              <g transform="translate(0, 0)">
                                {/* Isometric Box Design */}
                                {/* Left Face panel */}
                                <path d="M 200 110 L 100 65 L 100 145 L 200 190 Z" fill="#b0865d" stroke="#8c653d" strokeWidth="1.5" />
                                {/* Right Face panel */}
                                <path d="M 200 110 L 300 65 L 300 145 L 200 190 Z" fill="#996e47" stroke="#7d5530" strokeWidth="1.5" strokeLinejoin="miter" />
                                {/* Top Face Left Flap */}
                                <path d="M 200 110 L 100 65 L 150 42 L 250 87 Z" fill="#c39d75" stroke="#9e744b" strokeWidth="1" />
                                {/* Top Face Right Flap */}
                                <path d="M 200 110 L 300 65 L 250 42 L 150 87 Z" fill="#cb9d75" stroke="#a37850" strokeWidth="1" />
                                
                                {/* Structural Flap lines */}
                                <line x1="150" y1="87" x2="250" y2="42" stroke="#4a2e16" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />
                                
                                {/* Label printings */}
                                <text x="145" y="115" fill="#3a2512" fontSize="9" fontFamily="monospace" fontWeight="bold" transform="skewY(23.5)" opacity="0.8">
                                  LeafBot ECO-KRAFT
                                </text>
                                <text x="145" y="128" fill="#3a2512" fontSize="7" fontFamily="sans-serif" transform="skewY(23.5)" opacity="0.6">
                                  SJTU Zero Bay
                                </text>

                                {/* Mini recycling symbol */}
                                <path d="M 240 100 L 250 115 L 243 118 Z" fill="#10b981" opacity="0.75" transform="skewY(-23.5)" />
                                <text x="248" y="115" fill="#10b981" fontSize="7" fontWeight="extrabold" transform="skewY(-23.5)">♲</text>

                                {/* Blinking annotation pointers */}
                                <circle cx="200" cy="110" r="4.5" fill="#10b981" className="animate-ping" />
                                <circle cx="200" cy="110" r="3" fill="#10b981" />

                                <circle cx="150" cy="140" r="4.5" fill="#3b82f6" className="animate-ping" />
                                <circle cx="150" cy="140" r="3" fill="#3b82f6" />
                              </g>
                            </svg>
                          )}

                          {selectedSpecimen.id === 'maker-bag' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48 drop-shadow-2xl">
                              <defs>
                                <linearGradient id="vein" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.1" />
                                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                                </linearGradient>
                                <radialGradient id="bag-sh" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#000000" stopOpacity="0.5"/>
                                  <stop offset="100%" stopColor="#000000" stopOpacity="0"/>
                                </radialGradient>
                              </defs>
                              
                              {/* Shadow */}
                              <ellipse cx="200" cy="195" rx="80" ry="8" fill="url(#bag-sh)" />

                              {/* Bag body isometric representation */}
                              {/* Left bevel / gusset side */}
                              <path d="M 140 190 L 115 180 L 115 85 L 140 92 Z" fill="#ca8a04" stroke="#a16207" strokeWidth="1" />
                              
                              {/* Front wide panel */}
                              <path d="M 140 190 L 260 190 L 260 92 L 140 92 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
                              
                              {/* Inside mouth depth shadow */}
                              <path d="M 115 85 L 140 92 L 260 92 L 235 85 Z" fill="#713f12" />

                              {/* Ginkgo leaf vein watermark printed decoration */}
                              <path d="M 170 150 Q 190 120 180 100 Q 195 110 210 105 Q 210 130 200 155 Z" fill="url(#vein)" opacity="0.6" stroke="#ca8a04" strokeWidth="0.5" strokeDasharray="2,2" />
                              <line x1="170" y1="150" x2="200" y2="120" stroke="#a16207" strokeWidth="1.2" opacity="0.4" />
                              
                              {/* Rope Handles */}
                              {/* Back handle */}
                              <path d="M 175 92 Q 200 25 225 92" fill="none" stroke="#451a03" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                              
                              {/* Front handle */}
                              <path d="M 180 92 Q 200 30 220 92" fill="none" stroke="#6f4e37" strokeWidth="3.5" strokeLinecap="round" />
                              
                              {/* Handle metal grommets / eyelets */}
                              <circle cx="180" cy="95" r="4.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />
                              <circle cx="220" cy="95" r="4.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />

                              <text x="148" y="180" fill="#713f12" fontSize="8" fontFamily="sans-serif" fontWeight="bold">
                                SJTU ∙ SINCE 1896
                              </text>

                              {/* Blinking callout pointers */}
                              <circle cx="200" cy="61" r="4" fill="#f59e0b" className="animate-ping" />
                              <circle cx="200" cy="61" r="2.5" fill="#f59e0b" />

                              <circle cx="200" cy="140" r="4" fill="#10b981" className="animate-ping" />
                              <circle cx="200" cy="140" r="2.5" fill="#10b981" />
                            </svg>
                          )}

                          {selectedSpecimen.id === 'cup-eco' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48 drop-shadow-2xl">
                              <defs>
                                <radialGradient id="cup-sh" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#000000" stopOpacity="0.65"/>
                                  <stop offset="100%" stopColor="#000000" stopOpacity="0"/>
                                </radialGradient>
                                <linearGradient id="stemGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                                  <stop offset="0%" stopColor="#065f46" />
                                  <stop offset="100%" stopColor="#34d399" />
                                </linearGradient>
                              </defs>
                              
                              {/* Shadow */}
                              <ellipse cx="200" cy="195" rx="55" ry="7" fill="url(#cup-sh)" />

                              {/* Tapered flowerpot container */}
                              {/* Outer cup tube with gradient shadows */}
                              <path d="M 155 105 L 245 105 L 225 185 Q 200 192 175 185 Z" fill="#78350f" stroke="#451a03" strokeWidth="1" />
                              
                              {/* Rim border belt */}
                              <path d="M 153 105 L 247 105 L 245 92 L 155 92 Z" fill="#92400e" stroke="#451a03" strokeWidth="1" />

                              {/* Soil filling inner ellipse */}
                              <ellipse cx="200" cy="92" rx="45" ry="10" fill="#2d1505" stroke="#1c0d02" strokeWidth="1" />
                              
                              {/* Seedling fresh organic plant sprout */}
                              {/* Main Stem */}
                              <path d="M 200 90 Q 202 70 205 52" fill="none" stroke="url(#stemGrad)" strokeWidth="3" strokeLinecap="round" />
                              
                              {/* Left leaf */}
                              <path d="M 204 74 Q 180 62 175 75 Q 192 82 203 76 Z" fill="#10b981" stroke="#047857" strokeWidth="0.8" />
                              <line x1="202" y1="75" x2="182" y2="68" stroke="#047857" strokeWidth="0.8" opacity="0.6" />
                              
                              {/* Right leaf */}
                              <path d="M 205 63 Q 225 45 234 56 Q 218 68 206 62 Z" fill="#34d399" stroke="#059669" strokeWidth="0.8" />
                              <line x1="205" y1="62" x2="222" y2="52" stroke="#059669" strokeWidth="0.8" opacity="0.6" />

                              {/* Micro pores texture details */}
                              <circle cx="175" cy="125" r="1.2" fill="#d97706" opacity="0.6" />
                              <circle cx="185" cy="155" r="1.5" fill="#d97706" opacity="0.4" />
                              <circle cx="215" cy="135" r="1" fill="#d97706" opacity="0.6" />
                              <circle cx="225" cy="165" r="1.8" fill="#d97706" opacity="0.5" />
                              <circle cx="195" cy="175" r="1" fill="#d97706" opacity="0.7" />

                              {/* Blinking callout pointers */}
                              <circle cx="205" cy="52" r="4.5" fill="#34d399" className="animate-ping" />
                              <circle cx="205" cy="52" r="3" fill="#34d399" />

                              <circle cx="220" cy="145" r="4.5" fill="#f59e0b" className="animate-ping" />
                              <circle cx="220" cy="145" r="3" fill="#f59e0b" />
                            </svg>
                          )}
                        </div>

                        {/* Visual Callout Explanations with interactive highlights */}
                        <div className="w-full grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-900 text-[10px] font-sans antialiased text-slate-350">
                          {selectedSpecimen.id === 'box-pack' && (
                            <>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-emerald-400 block font-bold">{language === 'zh' ? '淀粉糊化极压' : 'Starch bonding'}</b>
                                  <span>{language === 'zh' ? '在2.5MPa高压下黏度强化固边' : 'Compacted at 2.5MPa pneumatic force'}</span>
                                </div>
                              </div>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-blue-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-blue-400 block font-bold">{language === 'zh' ? '粗壮长纤维' : 'Longer Fiber'}</b>
                                  <span>{language === 'zh' ? '法国梧桐落叶提供极佳柔韧度和刚性' : 'French sycamore leaves offer high bend index'}</span>
                                </div>
                              </div>
                            </>
                          )}

                          {selectedSpecimen.id === 'maker-bag' && (
                            <>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-amber-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-amber-400 block font-bold">{language === 'zh' ? '剑麻混编织' : 'Sisal Cordage'}</b>
                                  <span>{language === 'zh' ? '长粗纤维提手，荷载 6.5s 公斤不崩裂' : 'Sturdy dynamic carry pulls holding up to 6.5kg'}</span>
                                </div>
                              </div>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-emerald-400 block font-bold">{language === 'zh' ? '银杏本色黄' : 'Natural Gold hue'}</b>
                                  <span>{language === 'zh' ? '不加双氧水还原，展现叶片叶脉脉络' : 'No toxic bleaching agents, retains real leaf veins'}</span>
                                </div>
                              </div>
                            </>
                          )}

                          {selectedSpecimen.id === 'cup-eco' && (
                            <>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-emerald-400 block font-bold">{language === 'zh' ? '14天完全降解' : '14-Day Compost'}</b>
                                  <span>{language === 'zh' ? '直接入土分解化作微木质素肥料' : 'Direct soil planting, turning into raw organics'}</span>
                                </div>
                              </div>
                              <div className="bg-slate-900 border border-slate-800/80 p-1.5 rounded flex gap-1.5 items-start">
                                <span className="h-2 w-2 rounded-full bg-amber-500 mt-1 shrink-0" />
                                <div>
                                  <b className="text-amber-400 block font-bold">{language === 'zh' ? '高透水微纳米孔' : 'High Porosity'}</b>
                                  <span>{language === 'zh' ? '不含致密疏水蜡层，植物根须轻易穿透' : 'No synthetic toxic seal layer, encourages direct root growth'}</span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {specimenViewMode === 'exploded' && (
                    <motion.div
                      key="exploded_content"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4 flex-1 flex flex-col justify-center"
                    >
                      {/* Exploded / Component blueprint schematic */}
                      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 relative flex flex-col items-center justify-between min-h-[260px] overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                        
                        {/* Header annotation */}
                        <div className="absolute top-2 left-3 flex items-center gap-1.5 z-10 w-full">
                          <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                            {language === 'zh' ? '结构工业对开与拆解图' : 'Casting Exploded Structure Blueprint'}
                          </span>
                        </div>

                        {/* SVG Drawing */}
                        <div className="w-full flex-1 flex items-center justify-center relative mt-4 z-10">
                          {selectedSpecimen.id === 'box-pack' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48">
                              {/* Draw Flat Die-Cut Box Layout (展开刀模图) */}
                              <rect x="50" y="35" width="300" height="170" fill="none" rx="2" />
                              
                              {/* Segmented main panels */}
                              <g stroke="#0891b2" strokeWidth="1.5" fill="rgba(8, 145, 178, 0.08)" fillOpacity="0.4">
                                {/* Back panel */}
                                <rect x="110" y="80" width="80" height="70" />
                                {/* Bottom panel */}
                                <rect x="110" y="150" width="80" height="40" strokeDasharray="3,3" />
                                {/* Front panel */}
                                <rect x="110" y="10" width="80" height="70" strokeDasharray="3,3" />
                                {/* Left Side wall panel */}
                                <rect x="30" y="80" width="80" height="70" />
                                {/* Right Side wall panel */}
                                <rect x="190" y="80" width="80" height="70" />
                                {/* Side Flap fold-outs */}
                                <rect x="270" y="80" width="80" height="70" strokeDasharray="3,3" />
                                {/* Glue flap adhesive indicator */}
                                <path d="M 350 82 H 362 L 358 148 H 350 Z" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                              </g>

                              {/* Fold indicator arrows */}
                              <path d="M 70 115 H 100" stroke="#06b6d4" strokeWidth="1" markerEnd="url(#arrow)" strokeDasharray="2,2" />
                              <path d="M 230 115 H 260" stroke="#06b6d4" strokeWidth="1" markerEnd="url(#arrow)" strokeDasharray="2,2" />

                              {/* Labels printed directly onto flat mesh blueprint */}
                              <text x="140" y="118" fill="#a5f3fc" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.8">
                                {language === 'zh' ? '底折自锁板' : 'Main Plate'}
                              </text>
                              <text x="70" y="118" fill="#a5f3fc" fontSize="7" fontFamily="monospace" textAnchor="middle" opacity="0.7">
                                {language === 'zh' ? '侧翼' : 'Left Side'}
                              </text>
                              <text x="230" y="118" fill="#a5f3fc" fontSize="7" fontFamily="monospace" textAnchor="middle" opacity="0.7">
                                {language === 'zh' ? '侧翼' : 'Right Side'}
                              </text>
                              <text x="310" y="118" fill="#a5f3fc" fontSize="7" fontFamily="monospace" textAnchor="middle" opacity="0.7">
                                {language === 'zh' ? '插孔盖' : 'Lid Flap'}
                              </text>
                              <text x="356" y="117" fill="#f59e0b" fontSize="6" fontFamily="sans-serif" writingMode="tb" opacity="0.9">
                                {language === 'zh' ? '胶合侧带' : 'GLUE'}
                              </text>

                              {/* Annotations */}
                              <text x="135" y="185" fill="#22d3ee" fontSize="7" fontFamily="sans-serif">
                                {language === 'zh' ? '◆ 蓝线: 折叠压痕 (Scoring folds)' : '◆ Blue: Crease Folds'}
                              </text>
                              <text x="135" y="196" fill="#0891b2" fontSize="7" fontFamily="sans-serif">
                                {language === 'zh' ? '◆ 青线: 机械剪切 (Die-Cut lines)' : '◆ Cyan: Cut Profile'}
                              </text>
                            </svg>
                          )}

                          {selectedSpecimen.id === 'maker-bag' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48">
                              {/* Animated Disassembled Floating Components view for Maker Tote Bag */}
                              <g transform="translate(140, 25)">
                                {/* Twine String Handle Loop 1 (Floating Top) */}
                                <path d="M 30 20 Q 60 -15 90 20" fill="none" stroke="#e0a96f" strokeWidth="2.5" />
                                <text x="60" y="-1" fill="#f59e0b" fontSize="7" fontFamily="monospace" textAnchor="middle">
                                  {language === 'zh' ? '1x 提手剑麻拉绳 A' : '1x Sisal Cord A'}
                                </text>

                                {/* Connecting dotted line and arrow */}
                                <path d="M 30 20 V 45" stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />
                                <path d="M 90 20 V 45" stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />

                                {/* Front Plate (Floating Middle Left) */}
                                <rect x="0" y="50" width="120" height="80" fill="rgba(234, 179, 8, 0.12)" stroke="#ca8a04" strokeWidth="1" />
                                <circle cx="30" cy="62" r="3" fill="#1e293b" stroke="#94a3b8" />
                                <circle cx="90" cy="62" r="3" fill="#1e293b" stroke="#94a3b8" />
                                <text x="60" y="95" fill="#fef08a" fontSize="8" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                                  {language === 'zh' ? '前幅模件 (Front Cover)' : 'Front Body'}
                                </text>

                                {/* Side expander gussets (Drawn separated to indicate disassembly) */}
                                <path d="M -25 55 L -10 50 L -10 120 L -25 125 Z" fill="rgba(234, 179, 8, 0.05)" stroke="#ca8a04" strokeWidth="1" strokeDasharray="2,2" />
                                <text x="-17" y="95" fill="#ca8a04" fontSize="6" textAnchor="middle">
                                  {language === 'zh' ? '风琴风折' : 'Gusset'}
                                </text>

                                {/* Bottom Board Stiffener Cardboard (Floating Bottom) */}
                                <polygon points="10,150 110,150 120,165 20,165" fill="rgba(6, 182, 212, 0.18)" stroke="#06b6d4" strokeWidth="1" />
                                <text x="65" y="161" fill="#06b6d4" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                                  {language === 'zh' ? '2x 再生纸底托加固板' : 'Cardboard stiffener base'}
                                </text>

                                {/* Arrow from base block interior */}
                                <path d="M 60 145 V 132" stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />
                              </g>
                            </svg>
                          )}

                          {selectedSpecimen.id === 'cup-eco' && (
                            <svg viewBox="0 0 400 240" className="w-full max-h-48">
                              {/* Symmetrical Split Molds & Cross section structure */}
                              {/* Symmetrical Left Steel Mold Half (Slides Left) */}
                              <g transform="translate(45, 20)">
                                <path d="M 40 40 L 95 40 L 80 140 Q 60 145 40 140 Z" fill="#334155" stroke="#475569" strokeWidth="1.5" />
                                <line x1="40" y1="40" x2="10" y2="40" stroke="#64748b" strokeWidth="2" />
                                <circle cx="10" cy="40" r="4" fill="#94a3b8" />
                                <text x="65" y="95" fill="#94a3b8" fontSize="7" textAnchor="middle" fontWeight="bold">
                                  {language === 'zh' ? '上定位钢模(左)' : 'Left Mold'}
                                </text>
                              </g>

                              {/* Symmetrical Right Steel Mold Half (Slides Right) */}
                              <g transform="translate(205, 20)">
                                <path d="M 110 40 L 55 40 L 70 140 Q 90 145 110 140 Z" fill="#334155" stroke="#475569" strokeWidth="1.5" />
                                <line x1="110" y1="40" x2="140" y2="40" stroke="#64748b" strokeWidth="2" />
                                <circle cx="140" cy="40" r="4" fill="#94a3b8" />
                                <text x="85" y="95" fill="#94a3b8" fontSize="7" textAnchor="middle" fontWeight="bold">
                                  {language === 'zh' ? '上定位钢模(右)' : 'Right Mold'}
                                </text>
                              </g>

                              {/* Sliced pot in the middle showing roots */}
                              <g transform="translate(150, 45)">
                                {/* Soil shape */}
                                <ellipse cx="50" cy="20" rx="36" ry="7" fill="#1c0d02" />
                                
                                {/* Sprout on top */}
                                <path d="M 50 18 Q 51 0 53 -10" fill="none" stroke="#10b981" strokeWidth="2" />
                                
                                {/* Left half shell */}
                                <path d="M 14 18 L 10 18 L 25 115 Q 50 120 75 115 L 90 18 L 86 18 L 72 112 Q 50 117 28 112 Z" fill="#92400e" opacity="0.85" />
                                
                                {/* Roots penetration visualization */}
                                <g stroke="#d97706" strokeWidth="1" fill="none">
                                  {/* Root A */}
                                  <path d="M 50 20 Q 30 50 20 70 T 8 85" strokeWidth="1.2" />
                                  <line x1="8" y1="85" x2="2" y2="88" stroke="#34d399" strokeWidth="1" />
                                  <circle cx="2" cy="88" r="1.5" fill="#34d399" />

                                  {/* Root B */}
                                  <path d="M 50 20 Q 70 60 78 95 T 88 105" strokeWidth="1.5" />
                                  <line x1="88" y1="105" x2="95" y2="108" stroke="#34d399" strokeWidth="1" />
                                  <circle cx="95" cy="108" r="1.5" fill="#34d399" />
                                </g>

                                <text x="50" y="80" fill="#fcd34d" fontSize="7" textAnchor="middle" fontFamily="sans-serif">
                                  {language === 'zh' ? '植物根须穿壁示范' : 'Root Penetration'}
                                </text>
                              </g>

                              {/* Technical layout dimension guides */}
                              <line x1="140" y1="175" x2="260" y2="175" stroke="#475569" strokeWidth="0.8" strokeDasharray="3,3" />
                              <text x="200" y="184" fill="#475569" fontSize="6.5" fontFamily="monospace" textAnchor="middle">
                                Dimension fit check: D=68mm, H=82mm
                              </text>
                            </svg>
                          )}
                        </div>

                        {/* Technical specifications overlay */}
                        <div className="w-full text-[9px] font-mono text-slate-500 mt-2 text-center border-t border-slate-900 pt-1.5 flex justify-between items-center px-2">
                          <span>SYSTEM DRAWING: v0.4d</span>
                          <span>{language === 'zh' ? '◆ 左右对称高精刀模精确度: ±0.1mm' : '◆ Precision tolerances check: ±0.1mm'}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </motion.div>
        ) : (
          /* ========================================================== */
          /* ============= SUB-TAB B: ROBOT MATERIAL DIAGNOSTICS ============= */
          /* ========================================================== */
          <motion.div 
            key="robot_design_view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* Philosophical Banner Quotes from user request guidelines */}
            <div className="bg-slate-950 border border-rose-950/40 p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute -right-6 -bottom-10 opacity-5 pointer-events-none text-rose-500">
                <Settings className="h-40 w-40" />
              </div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest font-mono text-rose-405 font-bold bg-rose-950/50 border border-rose-900/45 px-2.5 py-0.5 rounded">
                    {language === 'zh' ? 'LeafBot 机器人全生命绿色工程理念' : 'LeafBot Sustainable Mechanical Philosophy'}
                  </span>
                  <blockquote className="text-sm font-sans font-semibold text-slate-200 leading-relaxed mt-1 italic border-l-2 border-rose-500 pl-3">
                    {language === 'zh' 
                      ? '“机器人用料并非要‘越高级越好（最贵最花哨）’，而是寻找黄金平衡点：耐晒、耐雨、抗摔性能、轻质、高性价比、极易标准化拆换维修、以及材料全链防污自闭环。”'
                      : '“Robot engineering choices should not chase speculative flashy materials, but find the baseline balance of sun/rain resistance, lightweight durability, assembly costs, easy field repairs, and sustainable loops.”'}
                  </blockquote>
                </div>
                
                <div className="shrink-0 flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 px-3.5 py-2 rounded-xl text-xs font-mono text-rose-400">
                  <Scale className="h-4 w-4" />
                  <span>{language === 'zh' ? '实用工程至上' : 'Honest Engineering First'}</span>
                </div>
              </div>
            </div>

            {/* Main Diagnostics Workbench Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Grid Column: Material Configurator Playground */}
              <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-5">
                <h4 className="font-display font-bold text-slate-200 text-sm border-b border-slate-800 pb-2.5 flex items-center gap-1.5">
                  <Scale className="h-4.5 w-4.5 text-rose-500" />
                  {language === 'zh' ? '机器人用材方案调整参数' : 'Adjust Material Specifications'}
                </h4>

                {/* Option 1: Outer Shell */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                    <span>{language === 'zh' ? '1. 机器人吸烟主体外壳' : '1. Core Body Casing & Armor'}</span>
                    <span className="text-[10px] font-mono text-slate-500 font-normal">Shell Protection</span>
                  </label>
                  <div className="space-y-1.5 font-sans">
                    <button
                      onClick={() => setShellMaterial('recycled-pp')}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex justify-between items-center cursor-pointer ${
                        shellMaterial === 'recycled-pp'
                          ? 'bg-emerald-950/40 border-emerald-500 text-slate-100 ring-1 ring-emerald-500/20'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      <div>
                        <div className="font-semibold flex items-center gap-1.5">
                          <span className="block h-2 w-2 rounded-full bg-emerald-400" />
                          {language === 'zh' ? '再生 PP / 再生 HDPE (推荐)' : 'Regenerated PP / Recycled HDPE'}
                        </div>
                        <span className="text-[10px] text-slate-455 block mt-0.5">
                          {language === 'zh' ? '轻盈、极耐候抗腐蚀、哑光防刮、模块化单板快拆' : 'Lightweight, rain/UV proof, textured skin, block replacement'}
                        </span>
                      </div>
                      {shellMaterial === 'recycled-pp' && <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 ml-1" />}
                    </button>

                    <button
                      onClick={() => setShellMaterial('pla-regular')}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex justify-between items-center cursor-pointer ${
                        shellMaterial === 'pla-regular'
                          ? 'bg-rose-950/40 border-rose-500 text-slate-100 ring-1 ring-rose-500/20'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      <div>
                        <div className="font-semibold flex items-center gap-1.5">
                          <span className="block h-2 w-2 rounded-full bg-rose-400" />
                          {language === 'zh' ? '普通 PLA 打印外壳 (慎选)' : 'Standard Plain PLA Casing'}
                        </div>
                        <span className="text-[10px] text-slate-455 block mt-0.5">
                          {language === 'zh' ? '易受室外高达55°C地面温软化、雨淋易水解霉变' : 'Fails outdoors, deforms under summer solar heat, poor rain wear'}
                        </span>
                      </div>
                      {shellMaterial === 'pla-regular' && <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 ml-1" />}
                    </button>

                    <button
                      onClick={() => setShellMaterial('flax-composite')}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex justify-between items-center cursor-pointer ${
                        shellMaterial === 'flax-composite'
                          ? 'bg-amber-950/40 border-amber-500 text-slate-100 ring-1 ring-amber-500/20'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-350'
                      }`}
                    >
                      <div>
                        <div className="font-semibold flex items-center gap-1.5">
                          <span className="block h-2 w-2 rounded-full bg-amber-400" />
                          {language === 'zh' ? '天然亚麻/竹纤维增强树脂面板 (点缀)' : 'Flax/Bamboo Fiber Bio-composite'}
                        </div>
                        <span className="text-[10px] text-slate-455 block mt-0.5">
                          {language === 'zh' ? '上盖与装饰框用，极具生物亲和、对非受力面吸振好' : 'Hatch cover trims, great rustic texture vibe, isolates gear hums'}
                        </span>
                      </div>
                      {shellMaterial === 'flax-composite' && <Sparkles className="h-4 w-4 text-amber-400 shrink-0 ml-1" />}
                    </button>
                  </div>
                </div>

                {/* Option 2: Standard Fasteners and Screws */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                    <span>{language === 'zh' ? '2. 紧固零部件与可拆解卡锁' : '2. Fastening & Assembly'}</span>
                    <span className="text-[10px] font-mono text-slate-500 font-normal">Fasteners Specification</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <button
                      onClick={() => setFastenerChoice('standard-m3')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        fastenerChoice === 'standard-m3'
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '防脱不锈钢M3螺丝螺栓' : 'Stainless M3 Screws'}
                    </button>
                    <button
                      onClick={() => setFastenerChoice('custom-glue')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        fastenerChoice === 'custom-glue'
                          ? 'bg-rose-950/40 border-rose-500 text-rose-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '强力浇黏封闭 (禁用胶水)' : 'Bonded Glued-joints'}
                    </button>
                  </div>
                  <span className="block text-[10px] text-slate-500 leading-tight">
                    {fastenerChoice === 'custom-glue' 
                      ? (language === 'zh' ? '🚫 警告：强胶水黏连会导致塑料与骨架纤维粘死、彻底失去二次降解回收及单模块自拆除修理可行性' : '🚫 Alert: Permanent chemical glues fuse non-similar materials, preventing circular automated dismantling.')
                      : (language === 'zh' ? '✓ 合理：不锈钢M3螺丝，标准化维护，不挑卸载工具，最适配校园内小班快速抢救换件' : '✓ Solid: Highly swappable, easy wrench tools to repair sub-assemblies locally')}
                  </span>
                </div>

                {/* Option 3: Backbone Frame */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                    <span>{language === 'zh' ? '3. 支撑大应力抗震主骨架' : '3. Internal Metal Spine'}</span>
                    <span className="text-[10px] font-mono text-slate-505 font-normal">Rigid Skeleton</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <button
                      onClick={() => setInternalFrame('recycled-alum')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        internalFrame === 'recycled-alum'
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '薄壁硬质再生铝合金' : 'Recycled Aluminum'}
                    </button>
                    <button
                      onClick={() => setInternalFrame('carbon-fancy')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        internalFrame === 'carbon-fancy'
                          ? 'bg-slate-950 text-amber-500 border-amber-500/40'
                          : 'bg-slate-950 border border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '酷炫碳纤维 (太炫耀)' : 'Extravagant Carbon-Fiber'}
                    </button>
                  </div>
                  <span className="block text-[10px] text-slate-500">
                    {internalFrame === 'carbon-fancy' 
                      ? (language === 'zh' ? '⚠️ 性能虽强但造价极奢难以校企量产，无法回炉冶炼再生，违背自然日低耗原则' : '⚠️ Carbon is rigid but incurs astronomical cost, cannot be melted down, opposing basic circular values')
                      : (language === 'zh' ? '✓ 铝：再生自融冶炼容易，高屈服，整体重量轻量有保障' : '✓ Aluminum: Zero structural fatigue in light sweeping, eco recycling certified')}
                  </span>
                </div>

                {/* Option 4: Rolling Treads */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-305 flex items-center justify-between">
                    <span>{language === 'zh' ? '4. 全野地履带外贴软包橡胶' : '4. Protective Outer Traction'}</span>
                    <span className="text-[10px] font-mono text-slate-500 font-normal">Crawler Pads</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <button
                      onClick={() => setTreadsMaterial('recycled-rubber')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        treadsMaterial === 'recycled-rubber'
                          ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '废旧再生轮胎橡胶' : 'Recycled Rubber + TPE'}
                    </button>
                    <button
                      onClick={() => setTreadsMaterial('virgin-pvc')}
                      className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                        treadsMaterial === 'virgin-pvc'
                          ? 'bg-rose-950/40 border-rose-500 text-rose-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                      }`}
                    >
                      {language === 'zh' ? '全新工业合成 PVC' : 'Virgin Synthetic PVC'}
                    </button>
                  </div>
                </div>

              </div>

              {/* Middle/Right Column: Live 2D Robot Material Visual Map with interactive highlight */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Visual Canvas depicting Selected Material and highlight spots */}
                <div className="bg-slate-950 border border-slate-805/80 rounded-2xl p-6 relative min-h-[380px] flex flex-col justify-between overflow-hidden shadow-inner">
                  
                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-0" />

                  {/* Top Header of Blueprint */}
                  <div className="flex justify-between items-center z-10">
                    <div>
                      <span className="text-[10px] font-mono text-rose-450 uppercase block tracking-widest font-bold">
                        {language === 'zh' ? '交互大零号湾机器人材料装配图' : 'LeafBot Engineering Blueprint Assembly Panel'}
                      </span>
                      <h4 className="text-sm font-sans font-extrabold text-slate-200 mt-0.5">
                        {language === 'zh' ? '实测材料方案受力与腐蚀诊断' : 'Stress & Weathering Structural diagnostics'}
                      </h4>
                    </div>

                    <div className="p-2 bg-slate-900/90 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-400">
                      Cortex MCU Core Status: <span className="text-emerald-400 font-bold">MONITORING</span>
                    </div>
                  </div>

                  {/* Physical Sketch of the Robot Shell pointing coordinates */}
                  <div className="relative flex-1 flex items-center justify-center my-6 z-10 py-4">
                    
                    {/* The Robot schematic chassis */}
                    <div className="relative w-80 h-52 bg-slate-900/80 border-2 border-slate-800 rounded-3xl p-4 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                      
                      {/* Internal Grid back for mechanical realism */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                      {/* Top Lid: Solar and Accent Panel */}
                      <div className={`h-11 rounded-xl border flex items-center justify-between px-3 text-xs transition-all relative ${
                        shellMaterial === 'recycled-pp' 
                          ? 'bg-emerald-950/40 border-emerald-500/80' 
                          : shellMaterial === 'pla-regular' 
                            ? 'bg-rose-950/40 border-rose-500/80 animate-pulse' 
                            : 'bg-amber-950/40 border-amber-500/80'
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold">
                          <Sun className="h-4 w-4 text-yellow-400 animate-spin-slow" />
                          <span>{language === 'zh' ? '上盖与顶板组件' : 'Hatch cover Trim'}</span>
                        </div>
                        <span className="text-[9px] font-mono px-2 py-0.5 bg-slate-950 rounded border border-slate-800">
                          {shellMaterial === 'recycled-pp' ? 'Polypropylene' : shellMaterial === 'pla-regular' ? 'PLA (Softens)' : 'Flax Bio-fiber'}
                        </span>
                      </div>

                      {/* Middle: Fasteners, MCUs & Internal Skeleton */}
                      <div className="flex-1 my-3 flex items-center justify-between gap-3 relative z-10">
                        {/* Skeleton frame beam */}
                        <div className={`p-2.5 rounded-lg border-2 text-[11px] font-semibold flex-1 flex flex-col items-center justify-center transition-all ${
                          internalFrame === 'recycled-alum'
                            ? 'bg-slate-950 border-emerald-500/70 text-slate-200'
                            : 'bg-slate-950 border-amber-500/60 text-slate-100'
                        }`}>
                          <Layers className="h-4.5 w-4.5 text-slate-400 mb-1" />
                          <span>{language === 'zh' ? '主承强刚骨架' : 'Main Rigid Frame'}</span>
                          <span className="text-[8px] text-slate-500 mt-0.5 font-mono">
                            {internalFrame === 'recycled-alum' ? 'Recycled Aluminum' : 'Carbon Super expensive'}
                          </span>
                        </div>

                        {/* Battery safe core (PC/ABS Flame-retardant) */}
                        <div className="p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-[10px] w-28 text-center flex flex-col items-center justify-center font-mono">
                          <Flame className="h-4 w-4 text-emerald-400 mb-1" />
                          <span className="text-[11px] text-slate-350 font-bold">{language === 'zh' ? '电池阻燃安全舱' : 'Battery Shield'}</span>
                          <span className="text-[8px] text-slate-500 block leading-none mt-1">{language === 'zh' ? 'PC/ABS 阻燃 + EPDM 密封' : 'FR PC-ABS + EPDM'}</span>
                        </div>
                      </div>

                      {/* Bottom Track drives / wheels */}
                      <div className="flex justify-between items-center pt-1 z-10">
                        <div className={`px-4 py-1.5 rounded-lg border flex items-center gap-1.5 text-[10px] font-semibold transition-all ${
                          treadsMaterial === 'recycled-rubber'
                            ? 'bg-emerald-950 border-emerald-600/80 text-emerald-300'
                            : 'bg-rose-950/40 border-rose-500/80 text-rose-305'
                        }`}>
                          <Activity className="h-3.5 w-3.5" />
                          <span>{language === 'zh' ? '左侧避震重负轨道' : 'L-Track Drives'}</span>
                          <span className="font-mono text-[8px] text-slate-500">
                            {treadsMaterial === 'recycled-rubber' ? 'Recycled Rubber TPE' : 'Virgin PVC microplastics'}
                          </span>
                        </div>

                        <div className={`px-4 py-1.5 rounded-lg border flex items-center gap-1.5 text-[10px] font-semibold transition-all ${
                          treadsMaterial === 'recycled-rubber'
                            ? 'bg-emerald-950 border-emerald-600/80 text-emerald-300'
                            : 'bg-rose-950/40 border-rose-500/80 text-rose-350'
                        }`}>
                          <Activity className="h-3.5 w-3.5" />
                          <span>{language === 'zh' ? '右侧全天候履履系统' : 'R-Track Drives'}</span>
                        </div>
                      </div>

                      {/* Left vertical floating warning alert badge for PLA weathering vulnerability */}
                      {shellMaterial === 'pla-regular' && (
                        <div className="absolute inset-x-0 inset-y-0 bg-rose-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-50">
                          <AlertTriangle className="h-8 w-8 text-rose-500 animate-bounce mb-2" />
                          <p className="text-xs font-bold text-slate-100 uppercase">
                            {language === 'zh' ? '⚠️ 高温天气形变崩溃警告！' : '⚠️ HIGH HEAT DEFORMATION WARNING!'}
                          </p>
                          <p className="text-[10px] text-slate-350 max-w-xs mt-1">
                            {language === 'zh' 
                              ? '当前选定的普通「PLA」在外形原型3D打印里很好用。但面临上海闵行体育公园开阔暴晒区时，地面温度可突升至55°C，PLA会丧失轴承内嵌紧固刚度起翘形变。同时由于雨水浸润其化学链容易老化断裂！' 
                              : 'Standard PLA holds up in student indoor expos but degrades rapidly under hot 55°C summer tarmac temperature or heavy rain. Shell will warp.'}
                          </p>
                          <button
                            onClick={() => setShellMaterial('recycled-pp')}
                            className="mt-3 px-3 py-1 bg-rose-600 text-white rounded font-mono text-[10px] cursor-pointer"
                          >
                            {language === 'zh' ? '切换为耐用 再生 PP' : 'Switch shell back to Recycled PP'}
                          </button>
                        </div>
                      )}

                      {/* Left vertical warning alert badge for glued joint permanent destruction */}
                      {fastenerChoice === 'custom-glue' && (
                        <div className="absolute inset-x-0 inset-y-0 bg-amber-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-40">
                          <AlertTriangle className="h-8 w-8 text-amber-500 animate-pulse mb-2" />
                          <p className="text-xs font-bold text-slate-100 uppercase">
                            {language === 'zh' ? '🚫 胶水永久黏死 回收受阻！' : '🚫 ADHESIVE PERMANENT RIGID MELTING BLOCKED'}
                          </p>
                          <p className="text-[9.5px] text-slate-350 max-w-xs mt-1 leading-relaxed">
                            {language === 'zh' 
                              ? '将紧固部位“用强热熔胶或502黏胶熔死”将使机器人完全丧失快拆修复可行性。哪怕一个指母大小卡扣撞碎，你也必须扔掉掉整副外壳，且异种物料污染导致在冶炼池无法纯净再生，严重偏离自然日的可回收评选。' 
                              : 'Permanently gluing chassis plates saves work now but ruins the end-of-life cycle. Single fractures require throwing away whole body panels, failing key environmental metrics.'}
                          </p>
                          <button
                            onClick={() => setFastenerChoice('standard-m3')}
                            className="mt-3 px-3 py-1 bg-amber-600 text-white rounded font-mono text-[10px] cursor-pointer"
                          >
                            {language === 'zh' ? '选用 标准化 M3 螺丝防螺栓' : 'Switch to standard M3 Screws'}
                          </button>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Dynamic engineering scorecard dashboard reflecting user selections */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 border-t border-slate-900 pt-4 z-10 w-full text-xs font-mono">
                    
                    {/* Durability score indicator */}
                    <div className="bg-slate-900/60 border border-slate-805 p-2.5 rounded-xl">
                      <span className="block text-[8px] text-slate-550 leading-none mb-1">{language === 'zh' ? '耐候防水防晒指数' : 'Weather / UV index'}</span>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${sysScore.weather < 60 ? 'text-rose-450' : 'text-emerald-400'}`}>
                          {sysScore.weather}%
                        </span>
                        <span className="text-[9px] text-slate-500">{sysScore.weather >= 80 ? 'Perfect' : 'Poor'}</span>
                      </div>
                    </div>

                    {/* Cost index */}
                    <div className="bg-slate-900/60 border border-slate-805 p-2.5 rounded-xl">
                      <span className="block text-[8px] text-slate-550 leading-none mb-1">{language === 'zh' ? '综合量产造价参数' : 'Assembly Cost'}</span>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${sysScore.price > 75 ? 'text-amber-400 font-extrabold' : 'text-emerald-400'}`}>
                          {sysScore.price}%
                        </span>
                        <span className="text-[9px] text-slate-500">{sysScore.price > 75 ? 'Premium' : 'Slight'}</span>
                      </div>
                    </div>

                    {/* Circular standard count */}
                    <div className="bg-slate-900/60 border border-slate-805 p-2.5 rounded-xl">
                      <span className="block text-[8px] text-slate-550 leading-none mb-1">{language === 'zh' ? '全寿命百分之百回收' : 'Compost/Cycle Ratio'}</span>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${sysScore.green < 70 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {sysScore.green}%
                        </span>
                        <span className="text-[9px] text-slate-500">{sysScore.green >= 90 ? 'Ideal' : 'Critical'}</span>
                      </div>
                    </div>

                    {/* Repair and replace index */}
                    <div className="bg-slate-900/60 border border-slate-805 p-2.5 rounded-xl">
                      <span className="block text-[8px] text-slate-550 leading-none mb-1">{language === 'zh' ? '极易无机维护/快拆' : 'Repair/Replace Index'}</span>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${sysScore.repair < 60 ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {sysScore.repair}%
                        </span>
                        <span className="text-[9px] text-slate-500">{sysScore.repair >= 85 ? 'Fast' : 'Hard'}</span>
                      </div>
                    </div>

                    {/* Shock performance */}
                    <div className="bg-slate-900/60 border border-slate-805 p-2.5 rounded-xl col-span-2 md:col-span-1">
                      <span className="block text-[8px] text-slate-550 leading-none mb-1">{language === 'zh' ? '非受力抗震吸音' : 'Hum Isolation'}</span>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-100">
                          {sysScore.vibration}%
                        </span>
                        <span className="text-[9px] text-slate-500">Normal</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* The Circular Life Lifecycle loop diagram depicting the entire eco-loop */}
                <div className="bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 p-5 rounded-2xl relative">
                  <h5 className="font-display font-semibold text-slate-205 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <ArrowRightLeft className="h-4.5 w-4.5 text-emerald-400 animate-pulse" />
                    {language === 'zh' ? 'LeafBot 完满自然自闭环链路' : 'Complete Closed-Loop Lifecycle'}
                  </h5>
                  
                  {/* Visual timeline flex blocks */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative text-xs">
                    
                    {/* Circle step 1 */}
                    <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl relative">
                      <span className="text-[9px] font-mono text-emerald-400 block font-bold">STAGE 01</span>
                      <span className="block font-semibold text-slate-200 mt-0.5">{language === 'zh' ? '绿源再生用料' : 'Eco Material'}</span>
                      <p className="text-[10px] text-slate-500 leading-tight mt-1">{language === 'zh' ? '机壳采用回收 PP、履带使用再生旧轮胎' : 'PP plastic frame, treads from recycled rubber'}</p>
                    </div>

                    {/* Arrow middle 1 */}
                    <div className="hidden md:flex items-center justify-center text-slate-600 select-none">
                      <ChevronRight className="h-6 w-6 animate-pulse" />
                    </div>

                    {/* Circle step 2 */}
                    <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl relative">
                      <span className="text-[9px] font-mono text-emerald-400 block font-bold">STAGE 02</span>
                      <span className="block font-semibold text-slate-200 mt-0.5">{language === 'zh' ? '低能落叶清扫' : 'Air Swirl Collector'}</span>
                      <p className="text-[10px] text-slate-500 leading-tight mt-1">{language === 'zh' ? '自主沿途雷达扫除，剑麻扫毛聚拢粗长纤维' : 'Sweeps park lanes, sisal gathers leaf mass'}</p>
                    </div>

                    {/* Arrow middle 2 */}
                    <div className="hidden md:flex items-center justify-center text-slate-600 select-none">
                      <ChevronRight className="h-6 w-6 animate-pulse" />
                    </div>

                    {/* Circle step 3 */}
                    <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl relative">
                      <span className="text-[9px] font-mono text-emerald-400 block font-bold">STAGE 03</span>
                      <span className="block font-semibold text-slate-200 mt-0.5">{language === 'zh' ? '无毒烘浆卡纸' : 'Eco Pulp Box'}</span>
                      <p className="text-[10px] text-slate-500 leading-tight mt-1">{language === 'zh' ? '无强氯强酸温Boil造纸，制备成抗压快递箱' : 'No toxic chlorine bleach, pressed into fiber packs'}</p>
                    </div>

                  </div>
                </div>

              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
