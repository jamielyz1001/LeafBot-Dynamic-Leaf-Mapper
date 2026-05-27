/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, 
  Cpu, 
  Layers, 
  Sparkles, 
  Sun, 
  Leaf, 
  FolderOpen, 
  Wrench, 
  ShieldCheck, 
  RotateCcw,
  Zap,
  Info
} from 'lucide-react';
import { Language } from '../types';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface RobotAnatomyProps {
  language: Language;
}

interface ComponentPart {
  id: string;
  nameZh: string;
  nameEn: string;
  materialZh: string;
  materialEn: string;
  descZh: string;
  descEn: string;
  weightZh: string;
  weightEn: string;
  offsetY: number; // Y transition in exploded view
  offsetX: number; // X transition in exploded view
  color: string;
  icon: React.ReactNode;
}

interface PartTargets {
  x: number;
  y: number;
  z: number;
}

interface PartOffsets {
  complete: PartTargets;
  exploded: PartTargets;
}

interface Robot3DViewerProps {
  designMode: 'complete' | 'exploded';
  selectedPartId: string;
  onSelectPart: (id: string) => void;
  language: Language;
}

function Robot3DViewer({ designMode, selectedPartId, onSelectPart, language }: Robot3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedPartIdRef = useRef(selectedPartId);
  const designModeRef = useRef(designMode);

  useEffect(() => {
    selectedPartIdRef.current = selectedPartId;
  }, [selectedPartId]);

  useEffect(() => {
    designModeRef.current = designMode;
  }, [designMode]);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 400;
    const height = 350;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617); // bg-slate-950
    scene.fog = new THREE.FogExp2(0x020617, 0.08);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(5.5, 4.2, 8.5);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 1.8;
    controls.minDistance = 3.5;
    controls.maxDistance = 15;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight1.position.set(5, 8, 4);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf43f5e, 0.4); // rose light accent
    dirLight2.position.set(-5, -2, -5);
    scene.add(dirLight2);

    const gridHelper = new THREE.GridHelper(12, 12, 0xe11d48, 0x1e293b); // rose & slate grid
    gridHelper.position.y = -2.0;
    scene.add(gridHelper);

    // Part groups
    const meshGroups: { [key: string]: THREE.Group } = {};

    // 1. Solar Canopy (solar)
    const solarGroup = new THREE.Group();
    const canopyGeo = new THREE.BoxGeometry(2.3, 0.1, 1.6);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.15,
      metalness: 0.85,
    });
    const canopy = new THREE.Mesh(canopyGeo, canopyMat);
    solarGroup.add(canopy);

    const solarPVGeo = new THREE.BoxGeometry(2.1, 0.02, 1.4);
    const solarPVMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.1,
      metalness: 0.95,
    });
    const solarPV = new THREE.Mesh(solarPVGeo, solarPVMat);
    solarPV.position.y = 0.06;
    solarGroup.add(solarPV);
    solarGroup.userData = { id: 'solar' };
    meshGroups['solar'] = solarGroup;
    scene.add(solarGroup);

    // 2. LiDAR Unit (lidar)
    const lidarGroup = new THREE.Group();
    const lBaseGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.2, 16);
    const lBaseMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.7 });
    const lBase = new THREE.Mesh(lBaseGeo, lBaseMat);
    lBase.position.y = -0.1;
    lidarGroup.add(lBase);

    const domeGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.25, 16);
    const domeMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.4,
      roughness: 0.1,
      metalness: 0.8
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.y = 0.125;
    lidarGroup.add(dome);

    const coreGeo = new THREE.BoxGeometry(0.25, 0.1, 0.08);
    const coreMat = new THREE.MeshStandardMaterial({ color: 0x0e7490 });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.y = 0.125;
    lidarGroup.add(coreMesh);
    lidarGroup.userData = { id: 'lidar' };
    meshGroups['lidar'] = lidarGroup;
    scene.add(lidarGroup);

    // 3. Shredder Core (pulverizer)
    const pulverizerGroup = new THREE.Group();
    const pCasingGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.5, 16);
    const pCasingMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3, metalness: 0.8 });
    const pCasing = new THREE.Mesh(pCasingGeo, pCasingMat);
    pulverizerGroup.add(pCasing);

    const pVentGeo = new THREE.BoxGeometry(0.2, 0.25, 1.1);
    const pVentMat = new THREE.MeshStandardMaterial({ color: 0x1f2937 });
    const ventL = new THREE.Mesh(pVentGeo, pVentMat);
    ventL.position.set(-0.7, 0, 0);
    const ventR = ventL.clone();
    ventR.position.set(0.7, 0, 0);
    pulverizerGroup.add(ventL, ventR);

    const bladeGroup = new THREE.Group();
    const b1Geo = new THREE.BoxGeometry(1.4, 0.04, 0.1);
    const bMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, metalness: 0.9 });
    const b1 = new THREE.Mesh(b1Geo, bMat);
    const b2 = b1.clone();
    b2.rotation.y = Math.PI / 2;
    bladeGroup.add(b1, b2);
    bladeGroup.position.y = -0.3;
    pulverizerGroup.add(bladeGroup);
    pulverizerGroup.userData = { id: 'pulverizer' };
    meshGroups['pulverizer'] = pulverizerGroup;
    scene.add(pulverizerGroup);

    // 4. Storage Bin (bin)
    const binGroup = new THREE.Group();
    const basketGeo = new THREE.BoxGeometry(1.2, 0.6, 1.2);
    const basketMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.5, metalness: 0.2 });
    const basket = new THREE.Mesh(basketGeo, basketMat);
    binGroup.add(basket);

    const bHandleGeo = new THREE.BoxGeometry(0.5, 0.1, 0.1);
    const bHandleMat = new THREE.MeshStandardMaterial({ color: 0x4a044e });
    const bHandle = new THREE.Mesh(bHandleGeo, bHandleMat);
    bHandle.position.set(0, 0, 0.65);
    binGroup.add(bHandle);
    binGroup.userData = { id: 'bin' };
    meshGroups['bin'] = binGroup;
    scene.add(binGroup);

    // 5. Crawler Chassis (chassis)
    const chassisGroup = new THREE.Group();
    const chBaseGeo = new THREE.BoxGeometry(1.8, 0.4, 1.3);
    const chBaseMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.7 });
    const chBase = new THREE.Mesh(chBaseGeo, chBaseMat);
    chassisGroup.add(chBase);

    const trLGeo = new THREE.BoxGeometry(2.1, 0.5, 0.3);
    const trLMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.8, metalness: 0.1 });
    const trL = new THREE.Mesh(trLGeo, trLMat);
    trL.position.set(-0.95, -0.05, 0);
    const trR = trL.clone();
    trR.position.set(0.95, -0.05, 0);
    chassisGroup.add(trL, trR);

    // Track gear details
    const gearGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.35, 10);
    gearGeo.rotateX(Math.PI / 2);
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 });
    const gL1 = new THREE.Mesh(gearGeo, gearMat);
    gL1.position.set(-0.95, -0.05, 0.7);
    const gL2 = gL1.clone();
    gL2.position.set(-0.95, -0.05, -0.7);
    const gR1 = gL1.clone();
    gR1.position.set(0.95, -0.05, 0.7);
    const gR2 = gL1.clone();
    gR2.position.set(0.95, -0.05, -0.7);
    chassisGroup.add(gL1, gL2, gR1, gR2);

    chassisGroup.userData = { id: 'chassis' };
    meshGroups['chassis'] = chassisGroup;
    scene.add(chassisGroup);

    // 6. Sisal Brushes (sweepers)
    const sweepersGroup = new THREE.Group();
    const bArmGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.8, 8);
    bArmGeo.rotateZ(Math.PI / 3);
    const bArmMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8 });
    const bArmL = new THREE.Mesh(bArmGeo, bArmMat);
    bArmL.position.set(-0.5, 0.1, -0.4);
    
    const bArmGeoR = bArmGeo.clone();
    bArmGeoR.rotateZ(-2 * Math.PI / 3);
    const bArmR = new THREE.Mesh(bArmGeoR, bArmMat);
    bArmR.position.set(0.5, 0.1, -0.4);
    sweepersGroup.add(bArmL, bArmR);

    const bDiscGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.25, 12);
    const bDiscMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.9 });
    const bDiscL = new THREE.Mesh(bDiscGeo, bDiscMat);
    bDiscL.position.set(-0.95, -0.15, -0.6);
    const bDiscR = bDiscL.clone();
    bDiscR.position.set(0.95, -0.15, -0.6);
    sweepersGroup.add(bDiscL, bDiscR);

    sweepersGroup.userData = { id: 'sweepers' };
    meshGroups['sweepers'] = sweepersGroup;
    scene.add(sweepersGroup);

    // Render configuration metrics
    const partTargets: { [key: string]: PartOffsets } = {
      solar: {
        complete: { x: 0, y: 1.4, z: 0 },
        exploded: { x: 0, y: 2.6, z: 0 }
      },
      lidar: {
        complete: { x: 0, y: 0.9, z: 0 },
        exploded: { x: 0, y: 1.7, z: 0 }
      },
      pulverizer: {
        complete: { x: 0, y: 0.4, z: 0 },
        exploded: { x: 0, y: 0.8, z: 0 }
      },
      bin: {
        complete: { x: 0, y: -0.1, z: 0.2 },
        exploded: { x: 0.6, y: 0.2, z: 1.2 }
      },
      chassis: {
        complete: { x: 0, y: -0.6, z: 0 },
        exploded: { x: 0, y: -1.2, z: 0 }
      },
      sweepers: {
        complete: { x: 0, y: -0.8, z: -0.3 },
        exploded: { x: -0.6, y: -1.5, z: -1.2 }
      }
    };

    const hoverColors: { [key: string]: number } = {
      solar: 0xf59e0b,
      lidar: 0x22d3ee,
      pulverizer: 0x34d399,
      bin: 0xa78bfa,
      chassis: 0xcbd5e1,
      sweepers: 0xfb923c
    };

    let animId: number;
    const clock = new THREE.Clock();

    // Event Raycasting click list and hover tracking
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-9999, -9999); // Offscreen initially
    let hoveredPartId: string | null = null;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleMouseLeave = () => {
      mouse.set(-9999, -9999);
      hoveredPartId = null;
      if (renderer.domElement) {
        renderer.domElement.style.cursor = 'default';
      }
    };

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      const time = clock.getElapsedTime();
      const curSelectedId = selectedPartIdRef.current;
      const curDesignMode = designModeRef.current;

      // Update raycaster for hover detection
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);
      let foundHoverId: string | null = null;

      for (let i = 0; i < intersects.length; i++) {
        let obj: THREE.Object3D | null = intersects[i].object;
        while (obj && obj !== scene) {
          if (obj.userData && obj.userData.id) {
            foundHoverId = obj.userData.id;
            break;
          }
          obj = obj.parent;
        }
        if (foundHoverId) break;
      }

      hoveredPartId = foundHoverId;
      if (renderer.domElement) {
        if (hoveredPartId) {
          renderer.domElement.style.cursor = 'pointer';
        } else {
          renderer.domElement.style.cursor = 'default';
        }
      }

      Object.keys(meshGroups).forEach((id) => {
        const group = meshGroups[id];
        const targets = curDesignMode === 'exploded' ? partTargets[id].exploded : partTargets[id].complete;

        const isSelected = curSelectedId === id;
        const isHovered = hoveredPartId === id;

        // Visual feedback animation states
        let targetScale = 1.0;
        if (isSelected && isHovered) {
          targetScale = 1.12;
        } else if (isSelected) {
          targetScale = 1.08;
        } else if (isHovered) {
          targetScale = 1.04; // subtle scale increase on hover
        }

        group.scale.x += (targetScale - group.scale.x) * 0.15;
        group.scale.y += (targetScale - group.scale.y) * 0.15;
        group.scale.z += (targetScale - group.scale.z) * 0.15;

        // Position Lerp with soft vertical hover bump
        let hoverYOffset = 0;
        if (isHovered && !isSelected) {
          hoverYOffset = 0.08; // subtle interactive lift
        }

        const targetX = targets.x;
        const targetY = targets.y + hoverYOffset;
        const targetZ = targets.z;

        group.position.x += (targetX - group.position.x) * 0.12;
        group.position.y += (targetY - group.position.y) * 0.12;
        group.position.z += (targetZ - group.position.z) * 0.12;

        if (isSelected) {
          group.position.y += Math.sin(time * 3.5) * 0.005;
        }

        group.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const mat = child.material as THREE.MeshStandardMaterial;
            if (isSelected) {
              const baseColor = new THREE.Color(0xf43f5e);
              if (isHovered) {
                mat.emissive.copy(baseColor);
                mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, 0.65, 0.15);
              } else {
                mat.emissive.copy(baseColor);
                mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, 0.45, 0.15);
              }
            } else if (isHovered) {
              // Thematic color glow matching component characteristics
              const hoverColorVal = hoverColors[id] || 0xf43f5e;
              mat.emissive = new THREE.Color(hoverColorVal);
              mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, 0.35, 0.15);
            } else {
              // Reset / background emissive mapping
              if (id === 'lidar' && child === dome) {
                mat.emissive = new THREE.Color(0x06b6d4);
                mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, 0.4, 0.15);
              } else {
                mat.emissive = new THREE.Color(0x000000);
                mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity || 0, 0, 0.15);
              }
            }
          }
        });
      });

      // Spin dynamic pieces
      if (bladeGroup) bladeGroup.rotation.y += 0.08;
      if (bDiscL) bDiscL.rotation.y += 0.05;
      if (bDiscR) bDiscR.rotation.y -= 0.05;
      if (coreMesh) coreMesh.rotation.y += 0.1;

      if (gL1 && gL2 && gR1 && gR2) {
        const speed = curDesignMode === 'exploded' ? 0.002 : 0.01;
        gL1.rotation.y += speed;
        gL2.rotation.y += speed;
        gR1.rotation.y += speed;
        gR2.rotation.y += speed;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    renderLoop();

    const handleCanvasClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const clickMouse = new THREE.Vector2();
      clickMouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      clickMouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(clickMouse, camera);
      const intersects = raycaster.intersectObjects(scene.children, true);

      for (let i = 0; i < intersects.length; i++) {
        let obj: THREE.Object3D | null = intersects[i].object;
        while (obj && obj !== scene) {
          if (obj.userData && obj.userData.id) {
            onSelectPart(obj.userData.id);
            return;
          }
          obj = obj.parent;
        }
      }
    };

    renderer.domElement.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('mouseleave', handleMouseLeave);
    renderer.domElement.addEventListener('click', handleCanvasClick);

    // Responsive Canvas Resizing
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth || 400;
      const h = 350;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement) {
        renderer.domElement.removeEventListener('mousemove', handleMouseMove);
        renderer.domElement.removeEventListener('mouseleave', handleMouseLeave);
        renderer.domElement.removeEventListener('click', handleCanvasClick);
        if (renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [onSelectPart]);

  return (
    <div className="w-full relative select-none">
      <div ref={containerRef} className="w-full h-[350px] rounded-xl overflow-hidden shadow-inner bg-slate-950" />
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 pointer-events-none bg-slate-900/80 border border-slate-800 rounded-full px-3.5 py-1 text-[8.5px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5 backdrop-blur-xs select-none">
        <span>🖱️ {language === 'zh' ? '拖拽旋转 · 滚轮缩放 · 点击选中部件' : 'Drag to Orbit · Scroll to Zoom · Click components'}</span>
      </div>
    </div>
  );
}

export default function RobotAnatomy({ language }: RobotAnatomyProps) {
  const [designMode, setDesignMode] = useState<'complete' | 'exploded'>('complete');
  const [selectedPartId, setSelectedPartId] = useState<string>('lidar');
  const [viewportMode, setViewportMode] = useState<'3d' | '2d'>('3d');

  // Definition of robot components
  const parts: ComponentPart[] = [
    {
      id: 'solar',
      nameZh: '1. 智能顶盖与太阳能板单元',
      nameEn: '1. Solar Canopy & Top Hatch',
      materialZh: '轻质钢化光伏玻璃 + 生物基外壳基座',
      materialEn: 'Tempered solar glass + Biopolymer composite shell',
      descZh: '顶盖集成高效柔性单晶硅太阳能电池片，即使在背阴林区，也能通过叶隙碎光获得 standby 补充电力。全密封磁吸式卡扣，易于快速清洁维护。',
      descEn: 'Integrated high-efficiency flexible monocrystalline solar cells gather trickle power from sun flecks filtering through campus trees. Magnetic snap-on waterproof lock.',
      weightZh: '450 克 (含卡圈)',
      weightEn: '450 grams (incl. lock-ring)',
      offsetY: -160,
      offsetX: 0,
      color: 'from-amber-400 to-amber-600',
      icon: <Sun className="h-4.5 w-4.5 text-amber-400" />
    },
    {
      id: 'lidar',
      nameZh: '2. LiDAR 激光雷达与导航中枢',
      nameEn: '2. LiDAR Dome & Main Navigation MCU',
      materialZh: '大零号湾定制 360° LiDAR 感应器 + Cortex-M55 微处理器',
      materialEn: 'Custom 360-deg TOF LiDAR + Cortex-M55 Edge AI micro-kit',
      descZh: '核心雷达装配于密封透明亚克力顶仓。实时通过激光点云（3cm精度）建立落叶深度及路缘高度模型。在大零号湾技术沙龙上被评为优秀边缘计算模组。',
      descEn: 'Sealed within a crystal dome. Dynamically measures leaf piling depth with high-precision 3cm ranging arrays. Edge-computing microcontrollers identify map coordinates.',
      weightZh: '180 克',
      weightEn: '180 grams',
      offsetY: -90,
      offsetX: 0,
      color: 'from-cyan-400 to-blue-500',
      icon: <Cpu className="h-4.5 w-4.5 text-cyan-400" />
    },
    {
      id: 'pulverizer',
      nameZh: '3. 高速离心叶片揉碎揉丝仓',
      nameEn: '3. Centrifugal Shredder & Pulverizer',
      materialZh: '不锈钢合金切割刀盘 + 纳米隔壁隔音罩',
      materialEn: 'Hardened stainless steel micro-cutters + composite dampeners',
      descZh: '在高速吸纳口上方加装了一套物理碎叶轧盘，将收集的残片直接预粉碎并拉出细长纤维，可使受体集纳舱空间利用率提升 400%，为后道造纸制样奠定完美材料。',
      descEn: 'Mounts dual-blade rotary shears above the intake nozzle. Shakes and splits coarse leaves into delicate fibers, saving immense collection chest volume while pre-treating the pulp.',
      weightZh: '620 克 (含高效电机)',
      weightEn: '620 grams (incl. high-speed motor)',
      offsetY: -20,
      offsetX: 0,
      color: 'from-emerald-400 to-teal-500',
      icon: <Settings className="h-4.5 w-4.5 text-teal-400" />
    },
    {
      id: 'bin',
      nameZh: '4. 快拆侧拉式可降解集叶仓',
      nameEn: '4. Quick-Release Leaf Storage Cartridge',
      materialZh: '透气降解麻类混纺袋 + 弹性橡胶边框',
      materialEn: 'Porous biodegradable fiber frame + Recycled canvas basket',
      descZh: '后置推拉盒。当 LeafBot 自主驶回“大零号湾”制浆实验基地时，由人工或机械手抽拉取出，所得优质碎屑可直接倒入碱煮浆液中。集叶舱自重极轻、透气不发霉。',
      descEn: 'Removable containment drawer placed behind the main unit. Designed to slide out easily for manual or robotic emptying into the laboratory bio-vessel upon returning.',
      weightZh: '310 克',
      weightEn: '310 grams',
      offsetY: 40,
      offsetX: 100,
      color: 'from-purple-400 to-purple-600',
      icon: <Leaf className="h-4.5 w-4.5 text-purple-400" />
    },
    {
      id: 'chassis',
      nameZh: '5. 全地形履带/麦克纳姆轮底盘',
      nameEn: '5. All-Terrain Tracked Drive Chassis',
      materialZh: 'PLA 生物降解塑料外保护 + 减震履带履履系统',
      materialEn: 'High-toughness biodeg-PLA armor + high-torque crawler drives',
      descZh: '闵行体育公园和校区大草坪路况复杂（含湿路面、青砖阶梯等）。底盘带有三合一悬挂，通过密齿传动带克服湿滑，且不伤害底草。',
      descEn: 'Configured for complex grass gradients and brick lanes found in Minhang locations. Dual-track rubber crawler avoids wheel slippage on moisture-loaded sod.',
      weightZh: '1150 克 (含耐磨电池)',
      weightEn: '1,150 grams (incl. batteries)',
      offsetY: 110,
      offsetX: 0,
      color: 'from-slate-400 to-slate-600',
      icon: <Layers className="h-4.5 w-4.5 text-slate-400" />
    },
    {
      id: 'sweepers',
      nameZh: '6. 天然剑麻旋转对向扫刷组',
      nameEn: '6. Double Sisal Scrubbing Brushes',
      materialZh: '天然剑麻环保毛刷 + 低耗能直流无刷马达',
      materialEn: 'Eco-friendly wild botanical sisal + quiet brushless geared motors',
      descZh: '前伸式倾斜扫帚。采用 100% 环保剑麻纤维刷毛，将落叶高效拨集至腹底，不仅刷扫干净，其自身磨损脱落的细毛也是土壤中可降解的自然养分。',
      descEn: 'Dual counter-rotating sweepers extend in front. Uses raw plant sisal fiber bristles, sweeping loose leaves to the suction neck and causing zero plastic micro-particle waste.',
      weightZh: '290 克',
      weightEn: '290 grams',
      offsetY: 90,
      offsetX: -120,
      color: 'from-orange-400 to-amber-500',
      icon: <Wrench className="h-4.5 w-4.5 text-orange-400" />
    },
  ];

  const selectedPart = parts.find(p => p.id === selectedPartId) || parts[0];

  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden" id="anatomy-card-wrapper">
      
      {/* Decorative Blueprint Technical Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(244,63,94,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(244,63,94,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* Header section with badge */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-5 mb-6 gap-4 relative z-10">
        <div>
          <span className="text-[10px] uppercase font-mono bg-red-950/60 border border-red-500/30 text-rose-400 px-3 py-1 rounded-full font-bold tracking-wider mb-2 inline-block">
            {language === 'zh' ? '「大零号湾」智造工坊成果' : 'Grand Zero Bay Incubation Outcome'}
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-100 flex items-center gap-2.5">
            <Wrench className="h-6 w-6 text-rose-500" />
            {language === 'zh' ? 'LeafBot 物理建模与结构外观剖析' : 'LeafBot Structural Anatomy & Industrial Design'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {language === 'zh' 
              ? '模拟上海闵行产学研项目中「LeafBot 智能小车」的完整组装与结构件拆解状态' 
              : 'Interact with the complete and exploded physical designs of the student prototype LeafBot'}
          </p>
        </div>

        {/* Toggle Form Mode buttons */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 shadow-inner">
          <button
            onClick={() => setDesignMode('complete')}
            className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-all font-sans font-semibold flex items-center gap-1.5 cursor-pointer ${
              designMode === 'complete'
                ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            id="anatomy-btn-complete"
          >
            <ShieldCheck className="h-4 w-4" />
            {language === 'zh' ? '完整装配形态' : 'Assembled Form'}
          </button>
          <button
            onClick={() => setDesignMode('exploded')}
            className={`px-4 py-2 text-xs sm:text-sm rounded-lg transition-all font-sans font-semibold flex items-center gap-1.5 cursor-pointer ${
              designMode === 'exploded'
                ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            id="anatomy-btn-exploded"
          >
            <Layers className="h-4 w-4" />
            {language === 'zh' ? '物理拆解形态 (爆破)' : 'Exploded Form'}
          </button>
        </div>
      </div>

      {/* Main Sandbox Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">

        {/* Column Left/Middle: Interactive Blueprint Canvas Area */}
        <div className="lg:col-span-7 bg-slate-950/60 rounded-2xl border border-slate-800/80 p-4 min-h-[460px] flex flex-col justify-between items-center relative overflow-hidden shadow-inner">
          
          {/* Advanced Viewport Mode Selector */}
          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 flex gap-1.5 z-20 shadow-md">
            <button
              onClick={() => setViewportMode('3d')}
              className={`px-3 py-1 text-[10px] uppercase font-mono font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewportMode === '3d'
                  ? 'bg-rose-500/20 border border-rose-500/30 text-rose-300 shadow-sm'
                  : 'text-slate-500 hover:text-slate-355'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5 animate-spin-slow text-rose-500" />
              {language === 'zh' ? '3D 探查器' : '3D Orbit'}
            </button>
            <button
              onClick={() => setViewportMode('2d')}
              className={`px-3 py-1 text-[10px] uppercase font-mono font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewportMode === '2d'
                  ? 'bg-rose-500/20 border border-rose-500/30 text-rose-300 shadow-sm'
                  : 'text-slate-500 hover:text-slate-355'
              }`}
            >
              <FolderOpen className="h-3.5 w-3.5 text-slate-400" />
              {language === 'zh' ? '2D 蓝图' : '2D CAD'}
            </button>
          </div>

          <div className="absolute top-4 right-4 bg-emerald-950/40 border border-emerald-800/20 rounded-lg px-3 py-1.5 text-[9px] font-mono text-emerald-400 flex items-center gap-1.5">
            <Zap className="h-3 w-3 animate-bounce" />
            <span>{designMode === 'complete' ? (language === 'zh' ? '已咬合联结' : 'FULLY LOCKED') : (language === 'zh' ? '多层向外漂移' : 'OFFSET DRIFT Active')}</span>
          </div>

          {/* Interactive Mechanical Sketch Container */}
          <div className="w-full flex-1 flex items-center justify-center relative mt-12 py-6">
            
            {viewportMode === '3d' ? (
              <Robot3DViewer
                designMode={designMode}
                selectedPartId={selectedPartId}
                onSelectPart={setSelectedPartId}
                language={language}
              />
            ) : (
              <>
                {/* Height Ruler Lines (shown in Exploded mode) */}
                {designMode === 'exploded' && (
                  <div className="absolute left-[8%] inset-y-12 w-6 border-l border-y border-slate-800 flex flex-col justify-between text-[8px] font-mono text-slate-500 pointer-events-none">
                    <span>Z-Offset: +240mm</span>
                    <span>Z-Offset: -120mm</span>
                  </div>
                )}

                {/* SVG Interactive Canvas */}
                <div className="relative w-72 h-[340px] flex items-center justify-center">

                  {/* Component Layer 1: Solar (Amber Glow) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[0].offsetY : 0,
                      x: designMode === 'exploded' ? parts[0].offsetX : 0,
                      scale: selectedPartId === 'solar' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                    onClick={() => setSelectedPartId('solar')}
                    className={`absolute w-48 h-12 rounded-xl border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'solar' 
                        ? 'bg-amber-600/30 border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.3)] z-30'
                        : 'bg-slate-900/90 border-amber-600/30 hover:border-amber-500/55 z-10'
                    }`}
                    style={{ top: '10%' }}
                  >
                    {/* Visual Lines linking in exploded mode */}
                    {designMode === 'exploded' && (
                      <div className="absolute left-1/2 bottom-[-24px] w-0.5 h-6 border-l border-dashed border-amber-500/40 -translate-x-1/2 pointer-events-none" />
                    )}
                    <Sun className={`h-4.5 w-4.5 absolute top-1.5 right-2 ${selectedPartId === 'solar' ? 'animate-spin-slow' : 'opacity-40'}`} />
                    <span className="text-[10px] font-mono font-bold text-amber-300">SOLAR ROOF UNIT</span>
                    <span className="text-[8px] font-mono text-amber-500/90 font-semibold">{language === 'zh' ? '单晶硅太阳能顶盖' : 'Photovoltaic Top'}</span>
                  </motion.div>

                  {/* Component Layer 2: LiDAR Center (Cyan Dome) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[1].offsetY : 0,
                      x: designMode === 'exploded' ? parts[1].offsetX : 0,
                      scale: selectedPartId === 'lidar' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 95, damping: 14 }}
                    onClick={() => setSelectedPartId('lidar')}
                    className={`absolute w-40 h-11 rounded-lg border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'lidar' 
                        ? 'bg-cyan-600/30 border-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.35)] z-29'
                        : 'bg-slate-900/95 border-cyan-500/20 hover:border-cyan-400/50 z-11'
                    }`}
                    style={{ top: '26%' }}
                  >
                    {designMode === 'exploded' && (
                      <div className="absolute left-1/2 bottom-[-24px] w-0.5 h-6 border-l border-dashed border-cyan-500/40 -translate-x-1/2 pointer-events-none" />
                    )}
                    <Cpu className="h-4 w-4 absolute top-1.5 right-2 text-cyan-400" />
                    <span className="text-[10px] font-mono font-bold text-cyan-300">LIDAR DOME MCU</span>
                    <span className="text-[8px] font-mono text-cyan-500">{language === 'zh' ? '边缘计算激光雷达' : 'Laser Telemetry Unit'}</span>
                  </motion.div>

                  {/* Component Layer 3: Shredder Core (Emerald) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[2].offsetY : 0,
                      x: designMode === 'exploded' ? parts[2].offsetX : 0,
                      scale: selectedPartId === 'pulverizer' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 95, damping: 15 }}
                    onClick={() => setSelectedPartId('pulverizer')}
                    className={`absolute w-44 h-12 rounded-xl border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'pulverizer' 
                        ? 'bg-emerald-600/30 border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.35)] z-28'
                        : 'bg-slate-900/95 border-emerald-500/20 hover:border-emerald-400/50 z-12'
                    }`}
                    style={{ top: '42%' }}
                  >
                    {designMode === 'exploded' && (
                      <div className="absolute left-1/2 bottom-[-24px] w-0.5 h-6 border-l border-dashed border-emerald-500/40 -translate-x-1/2 pointer-events-none" />
                    )}
                    <Settings className={`h-4 w-4 absolute top-1.5 right-2 text-emerald-400 ${selectedPartId === 'pulverizer' ? 'animate-spin' : ''}`} />
                    <span className="text-[10px] font-mono font-bold text-emerald-300">FIBER PULVERIZER</span>
                    <span className="text-[8px] font-mono text-emerald-500">{language === 'zh' ? '旋转式碎叶打浆模组' : 'Centrifugal Shredder'}</span>
                  </motion.div>

                  {/* Component Layer 4: Storage Bin (Purple, drifts right) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[3].offsetY : 0,
                      x: designMode === 'exploded' ? parts[3].offsetX : 0,
                      scale: selectedPartId === 'bin' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 90, damping: 15 }}
                    onClick={() => setSelectedPartId('bin')}
                    className={`absolute w-36 h-12 rounded-xl border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'bin' 
                        ? 'bg-purple-600/30 border-purple-400 shadow-[0_0_24px_rgba(168,85,247,0.35)] z-27'
                        : 'bg-slate-900/95 border-purple-500/20 hover:border-purple-400/50 z-13'
                    }`}
                    style={{ top: '56%', right: '8%' }}
                  >
                    <Leaf className="h-4 w-4 absolute top-1.5 right-2 text-purple-400" />
                    <span className="text-[10px] font-mono font-bold text-purple-300">LEAF CARTRIDGE</span>
                    <span className="text-[8px] font-mono text-purple-500">{language === 'zh' ? '生物制浆集纳框' : 'Pulp Collection Basket'}</span>
                  </motion.div>

                  {/* Component Layer 5: Chassis Main Frame (Black/Slate) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[4].offsetY : 0,
                      x: designMode === 'exploded' ? parts[4].offsetX : 0,
                      scale: selectedPartId === 'chassis' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                    onClick={() => setSelectedPartId('chassis')}
                    className={`absolute w-52 h-14 rounded-2xl border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'chassis' 
                        ? 'bg-slate-700/40 border-slate-400 shadow-[0_0_24px_rgba(148,163,184,0.3)] z-26'
                        : 'bg-slate-900/95 border-slate-700/30 hover:border-slate-500/50 z-14'
                    }`}
                    style={{ top: '70%' }}
                  >
                    <Layers className="h-4 w-4 absolute top-1.5 right-2 text-slate-400" />
                    <span className="text-[10px] font-mono font-bold text-slate-300">CRAWLER CHASSIS</span>
                    <span className="text-[8px] font-mono text-slate-400">{language === 'zh' ? '全地形避震履带底盘' : 'Direct-Drive Bottom Base'}</span>
                  </motion.div>

                  {/* Component Layer 6: Brushes (Orange, extends front/left) */}
                  <motion.div
                    animate={{
                      y: designMode === 'exploded' ? parts[5].offsetY : 0,
                      x: designMode === 'exploded' ? parts[5].offsetX : 0,
                      scale: selectedPartId === 'sweepers' ? 1.05 : 1
                    }}
                    transition={{ type: 'spring', stiffness: 90, damping: 15 }}
                    onClick={() => setSelectedPartId('sweepers')}
                    className={`absolute w-36 h-11 rounded-lg border cursor-pointer flex flex-col items-center justify-center transition-all ${
                      selectedPartId === 'sweepers' 
                        ? 'bg-orange-600/30 border-orange-400 shadow-[0_0_24px_rgba(249,115,22,0.35)] z-27'
                        : 'bg-slate-900/95 border-orange-500/20 hover:border-orange-400/50 z-15'
                    }`}
                    style={{ top: '80%', left: '-8%' }}
                  >
                    <Wrench className="h-4 w-4 absolute top-2 right-2 text-orange-400" />
                    <span className="text-[10px] font-mono font-bold text-orange-300">SISAL BRUSHES</span>
                    <span className="text-[8px] font-mono text-orange-500">{language === 'zh' ? '天然剑麻对向旋转扫毛' : 'Sisal Gathering Rakes'}</span>
                  </motion.div>

                </div>
              </>
            )}

          </div>

          {/* Interactive hints footer */}
          <div className="w-full pt-3 border-t border-slate-900 text-center text-[11px] text-slate-500 font-mono">
            {viewportMode === '3d' ? (
              language === 'zh'
                ? '✨ 3D 视图：支持鼠标拖拽旋转、滚轮放缩。直接点击 3D 构件进行选中探针'
                : '✨ 3D Mode: Drag to orbit, scroll to zoom. Click individual 3D objects to auto-select'
            ) : (
              language === 'zh'
                ? '✨ 2D 蓝图：点击任意彩色外围架构层可在右侧审阅其核心工艺与工程参数'
                : '✨ 2D Mode: Click any highlighted layer to review engineering material spec sheets on the right'
            )}
          </div>
        </div>

        {/* Column Right: Material Specification Sheet Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4" id="anatomy-details-panel">
          
          <div className="bg-slate-950 p-5 rounded-2xl border border-rose-900/20 relative shadow-inner">
            
            {/* Design Motif Stamp */}
            <div className="absolute top-4 right-4 text-rose-500/10">
              <Sparkles className="h-20 w-20 pointer-events-none" />
            </div>

            <h4 className="text-xs uppercase tracking-wider text-rose-400 font-mono font-bold flex items-center gap-1.5 mb-3">
              <Info className="h-4 w-4 shrink-0" />
              {language === 'zh' ? '选定组件精密构件说明书' : 'Selected Modular Tech Sheet'}
            </h4>

            {/* Transition animation to show change of state instantly */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPart.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4 relative z-10"
              >
                {/* Part Title and Icon */}
                <div className="flex items-center space-x-3.5 pb-2.5 border-b border-slate-800">
                  <div className={`p-2.5 rounded-lg bg-gradient-to-br ${selectedPart.color} shadow-lg text-white`}>
                    {selectedPart.icon}
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-slate-100 text-base">
                      {language === 'zh' ? selectedPart.nameZh : selectedPart.nameEn}
                    </h5>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      ID Tag: LEAFBOT-M12-{selectedPart.id.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Specific features table */}
                <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                  
                  {/* Material row */}
                  <div className="grid grid-cols-3 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-slate-500 font-mono">{language === 'zh' ? '核心用材' : 'Structure Base'}</span>
                    <span className="col-span-2 font-sans font-semibold text-slate-200">
                      {language === 'zh' ? selectedPart.materialZh : selectedPart.materialEn}
                    </span>
                  </div>

                  {/* Mass Weight row */}
                  <div className="grid grid-cols-3 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                    <span className="text-slate-500 font-mono">{language === 'zh' ? '单件质量' : 'Module Weight'}</span>
                    <span className="col-span-2 font-mono text-amber-400 font-bold">
                      {language === 'zh' ? selectedPart.weightZh : selectedPart.weightEn}
                    </span>
                  </div>

                  {/* Detailed Description */}
                  <div className="space-y-1.5">
                    <span className="block text-slate-500 font-mono text-[10px] uppercase tracking-wider">
                      {language === 'zh' ? '研发内涵 / 环保说明' : 'Engineering Scope & eco details'}
                    </span>
                    <p className="bg-slate-900/40 border border-slate-800 p-3 rounded-lg text-slate-300 leading-relaxed text-[11px] sm:text-xs">
                      {language === 'zh' ? selectedPart.descZh : selectedPart.descEn}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>



        </div>

      </div>

    </div>
  );
}
