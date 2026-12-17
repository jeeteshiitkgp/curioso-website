"use client";

import QuantumPositionWidget from './QuantumPositionWidget';
import OxoboraneWidget from './OxoboraneWidget';
import TalhesinWidget from './TalhesinWidget';
import SoftRobotWidget from './SoftRobotWidget';
import DiscrepancyWidget from './DiscrepancyWidget';
import StemLabCostCalculator from '@/components/StemLabCostCalculator';

export default function InteractiveExplainer({ name }) {
  if (name === 'quantum-position-verification') {
    return <QuantumPositionWidget />;
  }

  if (name === 'stable-oxoboranes') {
    return <OxoboraneWidget />;
  }

  if (name === 'talhesin-chromosome-glue') {
    return <TalhesinWidget />;
  }

  if (name === 'electronics-free-soft-robot') {
    return <SoftRobotWidget />;
  }

  if (name === 'math-fair-teams-discrepancy') {
    return <DiscrepancyWidget />;
  }

  if (name === 'stem-lab-cost-calculator') {
    return <StemLabCostCalculator />;
  }

  return null;
}
