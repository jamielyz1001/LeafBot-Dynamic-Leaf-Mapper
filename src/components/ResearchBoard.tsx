/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, BookOpen, Compass, Award, HelpCircle, HardDrive, Sprout, ClipboardCheck } from 'lucide-react';
import { Language } from '../types';

interface ResearchBoardProps {
  language: Language;
}

export default function ResearchBoard({ language }: ResearchBoardProps) {
  return (
    <div className="bg-slate-905 p-1 rounded-xl shadow-inner" id="gnhd-exhibition-main">
      
      {/* Tri-fold layout mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Wing Panel - Question, Hypothesis & Why GNHD */}
        <div className="bg-slate-905 border border-slate-700/50 rounded-xl p-5 shadow-lg space-y-5" id="exhibition-left-wing">
          {/* Header */}
          <div className="bg-emerald-950/40 p-3 border-l-4 border-emerald-500 rounded-r-lg">
            <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400">Section I • Natural Biology Inquiry</span>
            <h4 className="font-sans font-bold text-slate-100 flex items-center gap-1.5 mt-1">
              <Sprout className="h-5 w-5 text-emerald-400" />
              {language === 'zh' ? '提出问题与探究假设' : 'Inquiry Question & Hypothesis'}
            </h4>
          </div>

          {/* Core Question Card */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span className="text-xs font-mono font-semibold tracking-wider uppercase">
                {language === 'zh' ? '科学研究主导问题' : 'Scientific Inquiry Question'}
              </span>
            </div>
            <p className="text-slate-100 font-sans font-semibold text-xs sm:text-sm leading-relaxed">
              {language === 'zh'
                ? '“校园与社区里的落叶，究竟是只应被焚烧清扫的废弃垃圾，还是可以被精准定量、微机收集的天然高纤维资源？”'
                : '“Are fallen urban leaves merely a solid waste burden destined for incineration, or are they a dense, high-quality organic cellulose resource that can be mapped and harvested autonomously?”'}
            </p>
          </div>

          {/* Scientific Hypothesis Card */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-yellow-405 text-yellow-400">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span className="text-xs font-mono font-semibold tracking-wider uppercase">
                {language === 'zh' ? '拟定科学研究假设' : 'Research Hypothesis'}
              </span>
            </div>
            <p className="text-slate-300 font-sans text-xs sm:text-[13px] leading-relaxed">
              {language === 'zh' ? (
                <span>
                  <strong>假设 1:</strong> 落叶的天然堆积并不是随机的，其密度分布高度取决于局部微型空气流道以及建筑背风夹角。<br />
                  <strong>假设 2:</strong> 相比传统大扫帚人工打扫，搭载轮式微电机和压差吸扫装置的微型机器人，能降低 <strong>50%</strong> 劳动负荷并大幅削减道路死角的漏扫率，同时能提供零污染的纸浆纤维。
                </span>
              ) : (
                <span>
                  <strong>Hypothesis A:</strong> Fallen foliage deposition occurs in predictable, coordinate patterns dictated heavily by local wind-shadow buildings and sidewalk ventilation channels.<br />
                  <strong>Hypothesis B:</strong> A small low-cost sensor-guided LeafBot sweep prototype reduces repetitive cleaning labor by over <strong>50%</strong> and delivers pure, contaminant-free foliage cellulose.
                </span>
              )}
            </p>
          </div>

          {/* Why fits GNHD Core Values */}
          <div className="bg-slate-950/40 p-4 border border-slate-800/40 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-purple-400">
              <Award className="h-4 w-4" />
              <span className="text-xs font-mono font-semibold tracking-wider uppercase">
                {language === 'zh' ? '为何此选题完美符合环球自然日理念？' : 'Why this Fits GNHD Criteria'}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {language === 'zh'
                ? '环球自然日强调对自然科学的探究热情、数据实证逻辑以及表达能力。本课题不仅做自然实地考察 (树类、落叶规律调查)，还自主搭建机电软硬件小车，最后亲自探索天然马铃薯纸浆配方，打通了“自然生态观察”、“电子计算机硬件开发”与“可持续环保产品包装”的三阶闭环，是非常典型的主题研究。'
                : 'Global Natural History Day highlights student-led empirical logic, ecological concern, and public communication. This topic seamlessly links organic field tracking, micro hardware robotics, and cellulose upcycling, creating a cohesive scientific board.'}
            </p>
          </div>
        </div>

        {/* Center Panel (Tri-fold Core pane) - Research Methods & Mechanical architecture */}
        <div className="bg-slate-905 border border-slate-700/50 rounded-xl p-5 shadow-lg space-y-5" id="exhibition-center-wing">
          {/* Header */}
          <div className="bg-cyan-950/40 p-3 border-l-4 border-cyan-500 rounded-r-lg">
            <span className="text-[10px] uppercase font-mono tracking-wider text-cyan-400">Section II • Methodology & Engineering</span>
            <h4 className="font-sans font-bold text-slate-100 flex items-center gap-1.5 mt-1">
              <Compass className="h-5 w-5 text-cyan-400" />
              {language === 'zh' ? '探究方法与 LeafBot 机械图解' : 'Methodology & Robotic Schematics'}
            </h4>
          </div>

          {/* Five Step Study Approach */}
          <div className="space-y-3 text-xs">
            <div className="bg-slate-950 p-3 border border-slate-800 rounded-xl flex items-start space-x-3">
              <span className="h-5 w-5 rounded-full bg-slate-900 border border-slate-705 flex items-center justify-center font-mono font-bold text-cyan-400 shrink-0">1</span>
              <div>
                <span className="font-semibold text-slate-200 block">{language === 'zh' ? '定量定点实地监视' : 'Foliage Observation'}</span>
                <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">
                  {language === 'zh' ? '在校园内精选3-5个不同路面的斑块（沥青、大理石、草坪），定时拍照框选，计测厚度和天气关联。' : 'Observe 3-5 distinct sidewalk tiles daily. Count species types, coverage, and humidity variables.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-3 border border-slate-800 rounded-xl flex items-start space-x-3">
              <span className="h-5 w-5 rounded-full bg-slate-900 border border-slate-705 flex items-center justify-center font-mono font-bold text-cyan-400 shrink-0">2</span>
              <div>
                <span className="font-semibold text-slate-200 block">{language === 'zh' ? '智能小车实物硬构' : 'LeafBot Prototype Craft'}</span>
                <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">
                  {language === 'zh' ? '摒弃笨重高压大工业机械，组装以两驱减速微电机为动力、底部加挂旋转除电刷斗和真空收集腔的吸扫原型车。' : 'Built around a two-wheel driving gear, equipped with custom rotary electrostatic broom and soft intake container.'}
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-3 border border-slate-800 rounded-xl flex items-start space-x-3">
              <span className="h-5 w-5 rounded-full bg-slate-900 border border-slate-705 flex items-center justify-center font-mono font-bold text-cyan-400 shrink-0">3</span>
              <div>
                <span className="font-semibold text-slate-200 block">{language === 'zh' ? '极压造纸高比调和' : 'Recycling pulp Alchemy'}</span>
                <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">
                  {language === 'zh' ? '收集出的枯木落叶进行水浸去泥、干燥制粉，配合食用品级淀粉乳在多级滤网板中压制定型，打模测试抗剪强力。' : 'Raw leave chips are ground, blended with eco potato starches, filtered on dual wires, and compressed to measure tensile strengths.'}
                </p>
              </div>
            </div>
          </div>

          {/* LeafBot Hardware Exploded Blueprints */}
          <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 space-y-3">
            <span className="text-[10px] font-mono font-semibold tracking-tight text-slate-400 flex items-center gap-1.5 uppercase">
              <HardDrive className="h-4 w-4 text-cyan-300" />
              {language === 'zh' ? 'LeafBot 结构拆解及传感器覆盖' : 'Core Electronic Modules Diagram'}
            </span>

            {/* Simulated hardware card layout */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono leading-relaxed text-slate-400">
              <div className="p-2 border border-slate-800 bg-slate-900 rounded">
                <span className="text-slate-200 block font-semibold">Intake Broom 🐾</span>
                {language === 'zh' ? '前置旋转弹性尼龙滚刷，能无损刮起缝隙湿叶。' : 'Rotary sweep lifts moist oak leaf layers.'}
              </div>
              <div className="p-2 border border-slate-800 bg-slate-900 rounded">
                <span className="text-slate-200 block font-semibold">Optical Sensor 👁️</span>
                {language === 'zh' ? '底向可见光传感器，遇黑色路标边缘刹车避障。' : 'Downward photoreflector follows guide grids.'}
              </div>
              <div className="p-2 border border-slate-800 bg-slate-900 rounded">
                <span className="text-slate-200 block font-semibold">Vac-Suction 🌪️</span>
                {language === 'zh' ? '同轴高速微吸风机，提供底腔高速气压差吸拾。' : 'Micro co-axial vortex fan creates negative bar.'}
              </div>
              <div className="p-2 border border-slate-800 bg-slate-900 rounded">
                <span className="text-slate-200 block font-semibold">Power Dock ⚡</span>
                {language === 'zh' ? '模块化锂电池槽，自动侦测电量低压回港。' : 'Li-Po smart management handles return paths.'}
              </div>
            </div>
          </div>
        </div>

        {/* Right Wing Panel - Empirical Data, Concluding Thoughts & Ecology Recyclings */}
        <div className="bg-slate-905 border border-slate-700/50 rounded-xl p-5 shadow-lg space-y-5" id="exhibition-right-wing">
          {/* Header */}
          <div className="bg-orange-950/40 p-3 border-l-4 border-orange-500 rounded-r-lg">
            <span className="text-[10px] uppercase font-mono tracking-wider text-orange-400">Section III • Findings & Conclusion</span>
            <h4 className="font-sans font-bold text-slate-100 flex items-center gap-1.5 mt-1">
              <ClipboardCheck className="h-5 w-5 text-orange-400" />
              {language === 'zh' ? '研讨论断与最终生态结论' : 'Empirical Findings & Verdict'}
            </h4>
          </div>

          {/* Three Empirical Findings */}
          <div className="space-y-4 text-xs sm:text-sm">
            
            {/* Finding 1 */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                {language === 'zh' ? '发现 1：风口汇聚及 aerodynamical 规律' : 'Finding A: Spatial Wind-Eddies Work'}
              </span>
              <p className="text-slate-350 text-xs leading-relaxed">
                {language === 'zh'
                  ? '落叶并不均匀散落在主道，而是受热力环流影响，大量（约 65% 的树叶重量）汇集在看台死角或博温楼风口。因此进行“无差异式扫洒”是极大的能源冗余，应当部署 LeafBot 在风口常驻。'
                  : 'Foliage density does not disperse uniformly. Over 65% of net weight gathers in structural wind shadows. Running undirected cleaning sweepers consumes redundant energy.'}
              </p>
            </div>

            {/* Finding 2 */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                {language === 'zh' ? '发现 2：马铃薯黏结纤维完美抗撕' : 'Finding B: Starch-Bound Pulp Tensile'}
              </span>
              <p className="text-slate-350 text-xs leading-relaxed">
                {language === 'zh'
                  ? '实验证明，纯天然 100% 枯叶缺乏木质长纤维，极易破碎。若混配 15% 可降解淀粉糊或加入废纸芯的二次解纤维，其纸张拉伸模量大幅飙长过两倍，从而具备了极佳的工艺承重手提袋物理寿命！'
                  : 'Pure 105% raw fallen foliage pulp is brittle. By blending 15% starch-matrix glues or 10% secondary shredded cardboard stock, tensile structural strength surges by 2x.'}
              </p>
            </div>

            {/* Final Verdict Scientific conclusion banner */}
            <div className="bg-slate-950 border border-emerald-500/30 p-4.5 rounded-xl space-y-2 relative overflow-hidden">
              <div className="absolute right-1 bottom-1 text-slate-800 text-5xl font-mono opacity-25">Leaf</div>
              
              <h5 className="font-sans font-extrabold text-emerald-400 text-xs sm:text-sm">
                🏆 {language === 'zh' ? '探究总结：落叶自然流转模型' : 'Summary Thesis: The Circular Flow'}
              </h5>
              
              <p className="text-slate-300 text-xs leading-relaxed">
                {language === 'zh' ? (
                  <span>
                    落叶并不是无用的垃圾，只要拥有 <strong>一个小型机器人和简单的格网记录</strong>
                    ，我们便能让其生命自然流转：机器人替代人类重复打扫死角落叶，并将收集的材料洗、烘、磨、浆，重塑为完全生物可降解的特种画纸或物流礼盒。
                    这为现代智慧校园微气候治理提供了具有极高启发性、深具操作亲和性、充满环保温情度的完全实证样板！
                  </span>
                ) : (
                  <span>
                    Fallen leaves are rich biological assets. Driven by <strong>a small LeafBot and cellular micro heatmap logs</strong>, we easily establish a localized carbon-neutral loop. 
                    Rather than building complex massive incinerators, we employ nature\'s own materials for artistic pulps, offering a high-adaptability green showcase.
                  </span>
                )}
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
