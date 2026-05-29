export interface OnboardingData {
  // Step 1: Company
  companyName: string;
  website: string;
  companySize: '1-10' | '11-50' | '51-200' | '200+';
  industry: string;

  // Step 2: Contact
  fullName: string;
  workEmail: string;
  role: string;
  phone: string;

  // Step 3: Use Case
  primaryGoals: string[];
  expectedVolume: string;
  additionalInfo: string;

  // Step 4: Review
  termsAccepted: boolean;
}

export interface WizardStep {
  id: number;
  title: string;
  isValid: boolean;
}

export type StepNumber = 1 | 2 | 3 | 4;
