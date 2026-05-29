'use client';

import { useState, useEffect } from 'react';
import type { ContactFormData } from '@/lib/validations';
import { contactSchema } from '@/lib/validations';
import styles from './Step.module.css';

interface StepContactProps {
  data: Partial<ContactFormData>;
  onNext: (data: ContactFormData) => void;
  onBack: () => void;
}

export default function StepContact({ data, onNext, onBack }: StepContactProps) {
  const [formData, setFormData] = useState<Partial<ContactFormData>>({
    fullName: data.fullName || '',
    workEmail: data.workEmail || '',
    role: data.role || '',
    phone: data.phone || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync with props when data changes
  useEffect(() => {
    setFormData({
      fullName: data.fullName || '',
      workEmail: data.workEmail || '',
      role: data.role || '',
      phone: data.phone || '',
    });
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = contactSchema.safeParse(formData);
    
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

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.title}>Contact Information</h2>
        <p className={styles.subtitle}>How can we reach you?</p>
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="fullName" className="label">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            className={`input ${errors.fullName ? 'input-error' : ''}`}
            placeholder="John Doe"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            autoFocus
          />
          {errors.fullName && (
            <span className="error-message">{errors.fullName}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="workEmail" className="label">
            Work Email *
          </label>
          <input
            id="workEmail"
            type="email"
            className={`input ${errors.workEmail ? 'input-error' : ''}`}
            placeholder="john@company.com"
            value={formData.workEmail}
            onChange={(e) => handleChange('workEmail', e.target.value)}
          />
          {errors.workEmail && (
            <span className="error-message">{errors.workEmail}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="role" className="label">
            Role *
          </label>
          <input
            id="role"
            type="text"
            className={`input ${errors.role ? 'input-error' : ''}`}
            placeholder="CEO, CTO, Product Manager, etc."
            value={formData.role}
            onChange={(e) => handleChange('role', e.target.value)}
          />
          {errors.role && (
            <span className="error-message">{errors.role}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone" className="label">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            className={`input ${errors.phone ? 'input-error' : ''}`}
            placeholder="+1 (555) 123-4567"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
          {errors.phone && (
            <span className="error-message">{errors.phone}</span>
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
