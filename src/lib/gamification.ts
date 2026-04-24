import { Doctor, Patient } from '../types';

export const calculateRank = (level: number): string => {
  if (level <= 2) return 'Resident';
  if (level <= 5) return 'Specialist';
  if (level <= 8) return 'Senior Consultant';
  return 'Elite Diagnostician';
};

export const assignBadges = (doctor: Doctor): string[] => {
  const badges: string[] = [];
  if (doctor.stats.avgResponseTime < 2) badges.push('Fast Responder');
  if (doctor.stats.accuracy > 90) badges.push('High Accuracy');
  if (doctor.stats.criticalCases >= 20) badges.push('Critical Expert');
  return badges;
};

export const updateXP = (doctor: Doctor, patient: Patient, responseTime: number, isAccurate: boolean): { xp: number; level: number; feedback: string[] } => {
  // Let's implement the exact new logic:
  let finalXpGain = 10;
  let newFeedback: string[] = [];

  if (responseTime < 2) {
    finalXpGain += 30;
    newFeedback.push('+30 XP – Fast Response');
  }

  if (isAccurate) {
    finalXpGain += 20;
    newFeedback.push('+20 XP – AI Match');
    newFeedback.push('Matched AI Prediction');
  } else {
    newFeedback.push('Deviation detected – Review suggested');
  }

  if (patient.priorityLevel === 'Critical') {
    finalXpGain = Math.floor(finalXpGain * 1.5);
    newFeedback.push('x1.5 Multiplier – Critical Case');
  }

  let newXP = doctor.xp + finalXpGain;
  let newLevel = doctor.level;

  while (newXP >= 100) {
    newLevel += 1;
    newXP -= 100;
    newFeedback.push(`Level Up! New Level: ${newLevel}`);
  }

  return { xp: newXP, level: newLevel, feedback: newFeedback };
};

export const updateScore = (doctor: Doctor, patient: Patient, responseTime: number, isAccurate: boolean): { score: number; feedback: string[] } => {
  let scoreGain = 0;
  const feedback: string[] = [];

  if (patient.priorityLevel === 'Critical') {
    scoreGain += 50;
    feedback.push('+50 Score – Critical Case');
  } else if (patient.priorityLevel === 'Normal' && patient.aiAnalysis.riskLevel === 'Critical') {
    scoreGain -= 20;
    feedback.push('-20 Score – Missed High-Risk Case');
  }

  if (responseTime < 2) {
    scoreGain += 30;
    feedback.push('+30 Score – Fast Response');
  }

  if (isAccurate) {
    scoreGain += 20;
    // feedback already handled in XP, or add here if needed, but user just wants it in floating feedback
  }

  if (patient.priorityLevel === 'Critical') {
    scoreGain = Math.floor(scoreGain * 1.5);
  }

  return { score: doctor.score + scoreGain, feedback };
};
