'use client';

import { useState, useEffect } from 'react';
import type { UseCaseFormData } from '@/lib/validations';
import { useCaseSchema } from '@/lib/validations';
import { PRIMARY_GOALS, EXPECTED_VOLUMES } from '@/lib/constants';
import styles from './Step.module.css';
import chipsStyles from './Chips.module.css';

interface StepUseCaseProps {
  data: Partial<UseCaseFormData>;
  onNext: (data: UseCaseFormData) => void;
  onBack: () => void;
}

export default function StepUseCase({ data, onNext, onBack }: StepUseCaseProps) {
  const [formData, setFormData] = useState<Partial<UseCaseFormData>>({
    primaryGoals: data.primaryGoals || [],
    expectedVolume: data.expectedVolume || '',
    additionalInfo: data.additionalInfo || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync with props when data changes
  useEffect(() => {
    setFormData({
      primaryGoals: data.primaryGoals || [],
      expectedVolume: data.expectedVolume || '',
      additionalInfo: data.additionalInfo || '',
    });
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = useCaseSchema.safeParse(formData);
    
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          newErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    onNext(result.data);
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => {
      const goals = prev.primaryGoals || [];
      const newGoals = goals.includes(goal)
        ? goals.filter(g => g !== goal)
        : [...goals, goal];
      return { ...prev, primaryGoals: newGoals };
    });
    if (errors.primaryGoals) {
      setErrors(prev => ({ ...prev, primaryGoals: '' }));
    }
  };

  const handleVolumeChange = (volume: string) => {
    setFormData(prev => ({ ...prev, expectedVolume: volume }));
    if (errors.expectedVolume) {
      setErrors(prev => ({ ...prev, expectedVolume: '' }));
    }
  };

  const handleAdditionalInfoChange = (value: string) => {
    if (value.length <= 500) {
      setFormData(prev => ({ ...prev, additionalInfo: value }));
      if (errors.additionalInfo) {
        setErrors(prev => ({ ...prev, additionalInfo: '' }));
      }
    }
  };

  const charCount = formData.additionalInfo?.length || 0;

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.title}>Use Case</h2>
        <p className={styles.subtitle}>Help us understand your needs</p>
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label className="label">
            Primary Goals * (select at least one)
          </label>
          <div className={chipsStyles.container}>
            {PRIMARY_GOALS.map((goal) => (
              <button
                key={goal}
                type="button"
                className={`chip ${formData.primaryGoals?.includes(goal) ? 'chip-selected' : ''}`}
                onClick={() => toggleGoal(goal)}
              >
                {goal}
              </button>
            ))}
          </div>
          {errors.primaryGoals && (
            <span className="error-message">{errors.primaryGoals}</span>
          )}
        </div>

        <div className={styles.field}>
          <label className="label">
            Expected Volume *
          </label>
          <div className={chipsStyles.radioContainer}>
            {EXPECTED_VOLUMES.map((volume) => (
              <label key={volume} className={chipsStyles.radioLabel}>
                <input
                  type="radio"
                  name="expectedVolume"
                  value={volume}
                  checked={formData.expectedVolume === volume}
                  onChange={(e) => handleVolumeChange(e.target.value)}
                  className="radio"
                />
                <span>{volume}</span>
              </label>
            ))}
          </div>
          {errors.expectedVolume && (
            <span className="error-message">{errors.expectedVolume}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="additionalInfo" className="label">
            Anything else we should know?
          </label>
          <textarea
            id="additionalInfo"
            className={`textarea ${errors.additionalInfo ? 'input-error' : ''}`}
            placeholder="Tell us more about your specific needs..."
            value={formData.additionalInfo}
            onChange={(e) => handleAdditionalInfoChange(e.target.value)}
            rows={4}
          />
          <div className={chipsStyles.charCounter}>
            <span className={charCount > 450 ? chipsStyles.warning : ''}>
              {charCount}/500
            </span>
          </div>
          {errors.additionalInfo && (
            <span className="error-message">{errors.additionalInfo}</span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="submit" className="btn btn-primary">
          Continue
        </button>
      </div>
    </form>
  );
}
