export type Service = {
  slug: string;
  title: string;
  /** Shorter name used on the homepage. */
  short: string;
  summary: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'pre-diabetes',
    title: 'Pre-Diabetes Education Melbourne',
    short: 'Pre-diabetes',
    summary: 'Early-stage education and lifestyle strategies to slow or prevent progression to type 2 diabetes.',
  },
  {
    slug: 'newly-diagnosed',
    title: 'Newly Diagnosed Diabetes Support',
    short: 'Newly diagnosed',
    summary: 'Clear, unhurried guidance from day one — understand your diagnosis, your medications, and your next steps.',
  },
  {
    slug: 'injectable-medication',
    title: 'Injectable Medication & Insulin Education',
    short: 'Injectables and insulin',
    summary: 'Safe technique, dose understanding, storage, and troubleshooting for insulin and GLP-1 injectables.',
  },
  {
    slug: 'pregnancy-planning',
    title: 'Gestational Diabetes & Pregnancy Planning',
    short: 'Gestational diabetes and pregnancy',
    summary: 'Pre-conception care and gestational diabetes support — optimise glucose before and during pregnancy.',
  },
  {
    slug: 'blood-glucose-monitoring',
    title: 'Blood Glucose Monitoring (BGM)',
    short: 'Blood glucose monitoring',
    summary: 'Meter setup, technique, target ranges, and pattern-based adjustments for day-to-day control.',
  },
  {
    slug: 'continuous-glucose-monitoring',
    title: 'Continuous Glucose Monitoring (CGM) Setup',
    short: 'Continuous glucose monitoring',
    summary: 'CGM onboarding, sensor application, data interpretation, and integration with insulin therapy.',
  },
  {
    slug: 'insulin-pump-therapy',
    title: 'Insulin Pump Therapy & Commencement',
    short: 'Insulin pump therapy',
    summary: 'Full pump start programs, basal/bolus settings, and ongoing optimisation for all major pump platforms.',
  },
  {
    slug: 't1-t2-management',
    title: 'Type 1 & Type 2 Diabetes Management',
    short: 'Type 1 and type 2 management',
    summary: 'Ongoing review and education for adults living with type 1 or type 2 diabetes — from stable to complex.',
  },
];
