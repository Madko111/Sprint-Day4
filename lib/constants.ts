export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance',
  'E-commerce',
  'Education',
  'Manufacturing',
  'Real Estate',
  'Other',
];

export const PRIMARY_GOALS = [
  'Increase Revenue',
  'Improve Efficiency',
  'Scale Operations',
  'Better Analytics',
  'Team Collaboration',
  'Customer Support',
  'Marketing Automation',
  'Data Security',
];

export const EXPECTED_VOLUMES = [
  'Less than 100/month',
  '100-1,000/month',
  '1,000-10,000/month',
  'More than 10,000/month',
];

export const COMPANY_SIZES = [
  { value: '1-10', label: '1-10 employees' },
  { value: '11-50', label: '11-50 employees' },
  { value: '51-200', label: '51-200 employees' },
  { value: '200+', label: '200+ employees' },
] as const;
