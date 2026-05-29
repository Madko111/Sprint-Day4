'use client';

import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.text}>Step {currentStep} of {totalSteps}</span>
        <span className={styles.percentage}>{Math.round(progress)}%</span>
      </div>
      <div className={styles.bar}>
        <div 
          className={styles.fill} 
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
