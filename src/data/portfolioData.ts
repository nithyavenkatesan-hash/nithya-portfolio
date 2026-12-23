export type WorkCategory = 'All' | 'Power BI' | 'Certification';

export interface WorkItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: Exclude<WorkCategory, 'All'>;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  tools: string[];
  outcome: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'chart' | 'python' | 'database' | 'brain';
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  year: string;
}

export interface ToolkitItem {
  name: string;
  sublabel: string;
}

export const DEFAULT_PORTRAIT =
  '/assets/aistudio/Nithya_Sree-Photo_8fc2f01a.png';

export const PROFILE = {
  fullName: 'Nithya Sree Venkatesan',
  shortName: 'Nithya Sree',
  degree: 'B. Tech – Artificial Intelligence & Data Science',
  roleLine: 'AI & Data Science Student · Aspiring Analyst',
  location: 'Sriperumbudur, Tamil Nadu',
  countryLine: 'Based in Tamil Nadu, India',
  email: 'nithya.venkat.ds@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/nithya-sree-venkatesan-a68662335',
  linkedinDisplay: 'linkedin.com/in/nithya-sree-venkatesan',
  githubUrl: 'https://github.com/nithyavenkatesan-hash',
  githubDisplay: 'github.com/nithyavenkatesan-hash',
  summary:
    'Motivated B. Tech student specializing in Artificial Intelligence and Data Science with a strong foundation in Python, SQL, Data Analytics, and Machine Learning. Skilled in data visualization, data preprocessing, and developing analytical solutions using Excel and Power BI. Eager to apply technical knowledge and problem-solving skills through real-world projects and internship opportunities.',
  education: {
    institution: 'Sri Venkateswaraa College of Technology – Sriperumbudur',
    program: 'B. Tech – Artificial Intelligence & Data Science',
    cgpa: '7.78 / 10',
    expectedGraduation: '2028',
  },
  languages: ['English', 'Tamil'],
} as const;

export const FEATURED_WORK: WorkItem[] = [
  {
    id: 'automobile-sales-dashboard',
    title: 'Automobile Sales Performance Dashboard',
    shortTitle: 'Automobile Sales',
    subtitle: 'Power BI & Excel Dashboard',
    category: 'Power BI',
    year: '2025',
    image: '/src/assets/images/work_automobile_dashboard_1798049185138.jpg',
    imageAlt:
      'Editorial studio photograph of a laptop displaying an automobile sales performance dashboard in dark burgundy and champagne gold tones.',
    summary:
      'Interactive sales reporting dashboard built in Microsoft Excel and Power BI to track monthly performance, product line contribution, country-wise demand, and top-performing vehicles.',
    highlights: [
      'Analyzed automobile sales data using Microsoft Excel and Power BI.',
      'Created interactive KPI cards, charts, and slicers to track sales performance.',
      'Visualized monthly sales trends, product line performance, country-wise sales, and top 10 products.',
    ],
    tools: ['Power BI', 'Microsoft Excel', 'Data Visualization', 'KPI Design'],
    outcome:
      'Structured raw automobile sales figures into a clear executive view supporting rapid product and regional comparisons.',
  },
  {
    id: 'ecommerce-customer-behavior',
    title: 'E-Commerce Customer Behavior Analysis',
    shortTitle: 'E-Commerce Behavior',
    subtitle: 'Retention & Churn Dashboard',
    category: 'Power BI',
    year: '2025',
    image: '/src/assets/images/work_ecommerce_analytics_1798049185034.jpg',
    imageAlt:
      'Editorial photograph of a laptop showing customer retention trends and cohort heatmaps beside espresso and a linen notebook.',
    summary:
      'Interactive Power BI dashboard investigating customer purchasing patterns, retention behavior, and early signals of customer churn across segments.',
    highlights: [
      'Analyzed customer purchasing patterns and retention trends.',
      'Created an interactive dashboard using KPI cards, charts, and slicers.',
      'Identified customer behavior and potential churn patterns.',
    ],
    tools: ['Power BI', 'Microsoft Excel', 'Retention Analysis', 'Dashboarding'],
    outcome:
      'Surfaced actionable customer engagement patterns to support targeted retention and segmentation decisions.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'analytics-bi',
    title: 'Data Analytics & Power BI',
    description:
      'Transforming structured spreadsheets into interactive KPI dashboards, trend charts, and slicers using Power BI and Microsoft Excel.',
    iconKey: 'chart',
  },
  {
    id: 'python-preprocessing',
    title: 'Python & Data Preprocessing',
    description:
      'Cleaning, structuring, and visualizing datasets with NumPy, Pandas, and Matplotlib inside VS Code and Google Colab.',
    iconKey: 'python',
  },
  {
    id: 'sql-querying',
    title: 'SQL & Structured Analysis',
    description:
      'Writing clear queries to filter, group, and extract dependable patterns from relational datasets.',
    iconKey: 'database',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cert-ai-data-quality',
    title: 'AI Data Quality Analysis',
    detail: 'Don Bosco Tech',
    year: '2026',
  },
  {
    id: 'cert-c',
    title: 'C Programming',
    detail: 'CodeChef',
    year: '2025',
  },
  {
    id: 'cert-java',
    title: 'Java Programming',
    detail: 'CodeChef',
    year: '2025',
  },
];

export const TOOLKIT: ToolkitItem[] = [
  { name: 'Python', sublabel: 'Language' },
  { name: 'SQL', sublabel: 'Language' },
  { name: 'Microsoft Excel', sublabel: 'Data Analytics' },
  { name: 'Power BI', sublabel: 'Data Analytics' },
  { name: 'Data Visualization', sublabel: 'Data Analytics' },
  { name: 'NumPy', sublabel: 'Python Library' },
  { name: 'Pandas', sublabel: 'Python Library' },
  { name: 'Matplotlib', sublabel: 'Python Library' },
  { name: 'VS Code', sublabel: 'Tool' },
  { name: 'Google Colab', sublabel: 'Tool' },
];

export const SKILL_GROUPS = [
  { label: 'Languages', items: 'Python, SQL' },
  { label: 'Data Analytics', items: 'Microsoft Excel, Power BI, Data Visualization' },
  { label: 'Python Libraries', items: 'NumPy, Pandas, Matplotlib' },
  { label: 'Tools', items: 'VS Code, Google Colab' },
] as const;

export const CERTIFICATIONS = [
  'AI Data Quality Analysis – Don Bosco Tech – 2026',
  'C Programming – CodeChef – 2025',
  'Java Programming – CodeChef – 2025',
] as const;
