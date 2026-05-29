'use client';

import { useState, useEffect } from 'react';
import type { CompanyFormData } from '@/lib/validations';
import { companySchema } from '@/lib/validations';
import { INDUSTRIES, COMPANY_SIZES } from '@/lib/constants';
import styles from './Step.module.css';

interface StepCompanyProps {
  data: Partial<CompanyFormData>;
  onNext: (data: CompanyFormData) => void;
}

export default function StepCompany({ data, onNext }: StepCompanyProps) {
  const [formData, setFormData] = useState<Partial<CompanyFormData>>({
    companyName: data.companyName || '',
    website: data.website || '',
    companySize: data.companySize || undefined,
    industry: data.industry || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync with props when data changes
  useEffect(() => {
    setFormData({
      companyName: data.companyName || '',
      website: data.website || '',
      companySize: data.companySize || undefined,
      industry: data.industry || '',
    });
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = companySchema.safeParse(formData);
    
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

  const handleChange = (field: keyof CompanyFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.header}>
        <h2 className={styles.title}>Company Information</h2>
        <p className={styles.subtitle}>Tell us about your company</p>
      </div>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="companyName" className="label">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            className={`input ${errors.companyName ? 'input-error' : ''}`}
            placeholder="Acme Inc."
            value={formData.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            autoFocus
          />
          {errors.companyName && (
            <span className="error-message">{errors.companyName}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="website" className="label">
            Website *
          </label>
          <input
            id="website"
            type="url"
            className={`input ${errors.website ? 'input-error' : ''}`}
            placeholder="https://example.com"
            value={formData.website}
            onChange={(e) => handleChange('website', e.target.value)}
          />
          {errors.website && (
            <span className="error-message">{errors.website}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="companySize" className="label">
            Company Size *
          </label>
          <select
            id="companySize"
            className={`select ${errors.companySize ? 'input-error' : ''}`}
            value={formData.companySize || ''}
            onChange={(e) => handleChange('companySize', e.target.value)}
          >
            <option value="">Select company size</option>
            {COMPANY_SIZES.map((size) => (
              <option key={size.value} value={size.value}>
                {size.label}
              </option>
            ))}
          </select>
          {errors.companySize && (
            <span className="error-message">{errors.companySize}</span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="industry" className="label">
            Industry *
          </label>
          <select
            id="industry"
            className={`select ${errors.industry ? 'input-error' : ''}`}
            value={formData.industry}
            onChange={(e) => handleChange('industry', e.target.value)}
          >
            <option value="">Select industry</option>
            {INDUSTRIES.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
          {errors.industry && (
            <span className="error-message">{errors.industry}</span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary">
          Continue
        </button>
      </div>
    </form>
  );
}
