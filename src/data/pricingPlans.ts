export type PricingPlan = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  priceLabel: string;
  features: string[];
  highlight?: boolean;
};

/**
 * UPI_ID: replace with your real UPI ID before going live.
 * Every plan pays to the same UPI ID — only the amount in the QR/link changes.
 */
export const UPI_ID = 'yourupiid@upi';
export const PAYEE_NAME = 'DoLoHR';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'non-it',
    name: 'Non-IT Recruitment',
    subtitle: 'Suitable for Non-IT job seekers',
    price: 1499,
    priceLabel: '₹1,499',
    features: [
      'Resume Verification',
      'Profile Registration',
      'Job Matching',
      'Placement Assistance',
      'Email Support',
    ],
  },
  {
    id: 'it',
    name: 'IT Recruitment',
    subtitle: 'Suitable for IT Professionals',
    price: 3499,
    priceLabel: '₹3,499',
    features: [
      'Resume Screening',
      'Technical Profile Verification',
      'Premium Job Matching',
      'Interview Scheduling',
      'Placement Assistance',
      'Priority Support',
    ],
    highlight: true,
  },
  {
    id: 'training',
    name: 'Training Program',
    subtitle: 'Professional Training Course',
    price: 90000,
    priceLabel: '₹90,000',
    features: [
      'Complete Training',
      'Live Projects',
      'Industry Mentors',
      'Placement Support',
      'Certificate',
      'Career Guidance',
    ],
  },
];

export function buildUpiLink(amount: number): string {
  return `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
    PAYEE_NAME
  )}&am=${amount}&cu=INR`;
}
