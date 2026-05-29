import { z } from 'zod';

// Step 1: Company validation
export const companySchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  website: z.string().url('Please enter a valid URL (e.g., https://example.com)'),
  companySize: z.enum(['1-10', '11-50', '51-200', '200+']),
  industry: z.string().min(1, 'Please select an industry'),
});

// Step 2: Contact validation
export const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  workEmail: z.string().email('Please enter a valid work email'),
  role: z.string().min(2, 'Role must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
});

// Step 3: Use Case validation
export const useCaseSchema = z.object({
  primaryGoals: z.array(z.string()).min(1, 'Please select at least one goal'),
  expectedVolume: z.string().min(1, 'Please select expected volume'),
  additionalInfo: z.string().max(500, 'Maximum 500 characters allowed'),
});

// Step 4: Review validation
export const reviewSchema = z.object({
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
});

// Full form validation
export const fullFormSchema = companySchema
  .merge(contactSchema)
  .merge(useCaseSchema)
  .merge(reviewSchema);

export type CompanyFormData = z.infer<typeof companySchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type UseCaseFormData = z.infer<typeof useCaseSchema>;
export type ReviewFormData = z.infer<typeof reviewSchema>;
export type FullFormData = z.infer<typeof fullFormSchema>;
