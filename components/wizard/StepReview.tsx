'use client';

import { useState } from 'react';
import type { OnboardingData } from '@/lib/types';
import styles from './StepReview.module.css';

interface StepReviewProps {
  data: OnboardingData;
  onBack: () => void;
  onEdit: (step: number) => void;
  onSubmit: (termsAccepted: boolean) => void;
  isSubmitting: boolean;
}

export default function StepReview({ data, onBack, onEdit, onSubmit, isSubmitting }: StepReviewProps) {
  const [termsAccepted, setTermsAccepted] = useState(data.termsAccepted || false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      setError('You must accept the terms and conditions');
      return;
    }
    
    setError('');
    onSubmit(termsAccepted);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.title}>Review & Submit</h2>
        <p className={styles.subtitle}>Please review your information before submitting</p>
      </div>

      <div className={styles.sections}>
        {/* Company Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Company Information</h3>
            <button
              type="button"
              className={styles.editBtn}
              onClick={() => onEdit(1)}
            >
              Edit
            </button>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.row}>
              <span className={styles.label}>Company Name:</span>
              <span className={styles.value}>{data.companyName}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Website:</span>
              <span className={styles.value}>{data.website}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Company Size:</span>
              <span className={styles.value}>{data.companySize} employees</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Industry:</span>
              <span className={styles.value}>{data.industry}</span>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Contact Information</h3>
            <button
              type="button"
              className={styles.editBtn}
              onClick={() => onEdit(2)}
            >
              Edit
            </button>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.row}>
              <span className={styles.label}>Full Name:</span>
              <span className={styles.value}>{data.fullName}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Work Email:</span>
              <span className={styles.value}>{data.workEmail}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Role:</span>
              <span className={styles.value}>{data.role}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Phone:</span>
              <span className={styles.value}>{data.phone}</span>
            </div>
          </div>
        </div>

        {/* Use Case Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Use Case</h3>
            <button
              type="button"
              className={styles.editBtn}
              onClick={() => onEdit(3)}
            >
              Edit
            </button>
          </div>
          <div className={styles.sectionContent}>
            <div className={styles.row}>
              <span className={styles.label}>Primary Goals:</span>
              <span className={styles.value}>{data.primaryGoals.join(', ')}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.label}>Expected Volume:</span>
              <span className={styles.value}>{data.expectedVolume}</span>
            </div>
            {data.additionalInfo && (
              <div className={styles.row}>
                <span className={styles.label}>Additional Info:</span>
                <span className={styles.value}>{data.additionalInfo}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Terms */}
      <div className={styles.terms}>
        <label className={styles.termsLabel}>
          <input
            type="checkbox"
            className="checkbox"
            checked={termsAccepted}
            onChange={(e) => {
              setTermsAccepted(e.target.checked);
              setError('');
            }}
          />
          <span>
            I agree to the{' '}
            <a href="#" className={styles.link}>
              Terms and Conditions
            </a>{' '}
            and{' '}
            <a href="#" className={styles.link}>
              Privacy Policy
            </a>
          </span>
        </label>
        {error && <span className="error-message">{error}</span>}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onBack}
          disabled={isSubmitting}
        >
          Back
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner" />
              Submitting...
            </>
          ) : (
            'Submit'
          )}
        </button>
      </div>
    </form>
  );
}
