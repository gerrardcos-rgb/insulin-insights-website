export type Fee = { label: string; amount: number; duration?: string };

export const FEES = {
  intro: { label: 'Introduction call', amount: 0, duration: '15 min' },
  initial: { label: 'Initial new patient and gestational diabetes initial education', amount: 170, duration: '45 min' },
  extended: { label: 'Extended review and gestational diabetes insulin education', amount: 155 },
  review: { label: 'Review and gestational diabetes review', amount: 90, duration: '20 min' },
  gdmPackage: { label: 'GDM package', amount: 300 },
  pumpPackage: { label: 'Insulin pump package', amount: 480 },
} satisfies Record<string, Fee>;

export const FEE_LIST: Fee[] = Object.values(FEES);

export const formatFee = (fee: Fee) => (fee.amount === 0 ? 'Free' : `$${fee.amount}`);

export const REBATE_NOTE =
  'Medicare rebates are available with a referral under a GP chronic condition management plan. The Medicare rebate (item 10951) is $63.40.';
