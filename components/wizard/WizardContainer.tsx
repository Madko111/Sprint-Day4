'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { OnboardingData, StepNumber } from '@/lib/types';
import { storage } from '@/lib/storage';
import ProgressBar from './ProgressBar';
import StepCompany from './StepCompany';
import StepContact from './StepContact';
import StepUseCase from './StepUseCase';
import StepReview from './StepReview';
import styles from './WizardContainer.module.css';

const TOTAL_STEPS = 4;

export default function WizardContainer() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<StepNumber>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  
  const [formData, setFormData] = useState<Partial<OnboardingData>>({
    companyName: '',
    website: '',
    companySize: undefined,
    industry: '',
    fullName: '',
    workEmail: '',
    role: '',
    phone: '',
    primaryGoals: [],
    expectedVolume: '',
    additionalInfo: '',
    termsAccepted: false,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = storage.load();
    if (savedData) {
      setFormData(savedData);
    }
  }, []);

  // Save to localStorage whenever formData changes
  useEffect(() => {
    storage.save(formData);
  }, [formData]);

  const handleStepComplete = (stepData: Partial<OnboardingData>) => {
    const updatedData = { ...formData, ...stepData };
    setFormData(updatedData);
    
    // If in edit mode, return to review step
    if (isEditMode) {
      setCurrentStep(4);
      setIsEditMode(false);
    } else if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => (prev + 1) as StepNumber);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as StepNumber);
    }
  };

  const handleEdit = (step: number) => {
    setIsEditMode(true);
    setCurrentStep(step as StepNumber);
  };

  const handleSubmit = async (termsAccepted: boolean) => {
    setIsSubmitting(true);
    setError(null);

    // Update formData with termsAccepted
    const finalData = { ...formData, termsAccepted };

    try {
      const response = await fetch('/api/submit-onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Submission failed');
      }

      // Clear localStorage on success
      storage.clear();
      
      // Redirect to success page
      router.push('/onboarding/success');
    } catch (err) {
      console.error('Submission error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    handleSubmit(formData.termsAccepted || false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        
        {error && (
          <div className={styles.errorBanner}>
            <div className={styles.errorContent}>
              <span className={styles.errorIcon}>⚠️</span>
              <div className={styles.errorText}>
                <strong>Submission Failed</strong>
                <p>{error}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleRetry}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Retrying...' : 'Retry'}
            </button>
          </div>
        )}

        {currentStep === 1 && (
          <StepCompany
            data={formData}
            onNext={handleStepComplete}
          />
        )}

        {currentStep === 2 && (
          <StepContact
            data={formData}
            onNext={handleStepComplete}
            onBack={handleBack}
          />
        )}

        {currentStep === 3 && (
          <StepUseCase
            data={formData}
            onNext={handleStepComplete}
            onBack={handleBack}
          />
        )}

        {currentStep === 4 && (
          <StepReview
            data={formData as OnboardingData}
            onBack={handleBack}
            onEdit={handleEdit}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  );
}
