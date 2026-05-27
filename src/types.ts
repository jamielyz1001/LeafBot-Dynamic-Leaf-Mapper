/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'zh' | 'en';

export interface LocationData {
  id: string;
  nameZh: string;
  nameEn: string;
  x: number; // Percent of map width (0-100)
  y: number; // Percent of map height (0-100)
  baseLeafDensity: number; // 0 to 1
  currentLeafCount: number;
  dominantTreeZh: string;
  dominantTreeEn: string;
}

export interface LeafParticle {
  id: string;
  x: number; // px inside local map grid (e.g. 0 to 600)
  y: number; // px inside local map grid (e.g. 0 to 400)
  size: number;
  color: string;
  angle: number;
  isCollected: boolean;
  type: 'ginkgo' | 'platanus' | 'maple' | 'oak';
}

export interface Telemetry {
  charge: number; // 0-100
  collectedWeight: number; // grams
  distanceTraveled: number; // meters
  status: 'idle' | 'patrolling' | 'collecting' | 'charging' | 'returning';
  currentSpeed: number; // m/s
  efficiencyMultiplier: number; // Based on surface type
  surfaceType: 'asphalt' | 'tiles' | 'lawn';
}

export interface SweepLog {
  id: string;
  timestamp: string;
  locationZh: string;
  locationEn: string;
  weight: number; // grams
  dominantTypeZh: string;
  dominantTypeEn: string;
}

export interface ExperimentMetric {
  surfaceZh: string;
  surfaceEn: string;
  manualTime: string; // e.g. "5 min"
  manualWeight: number; // grams collected
  robotWeight: number; // grams collected
  robotMissRate: number; // % missed
  adaptabilityScore: number; // 1-5 stars
}

export type TransformStep = 'clean' | 'dry' | 'crush' | 'pulp' | 'mold';

export interface MaterialSample {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  leafPercentage: number;
  strength: 'Low' | 'Medium' | 'High';
  applicationsZh: string;
  applicationsEn: string;
}
