export const ALGERIAN_CITIES = [
  "Algiers", "Oran", "Constantine", "Annaba", "Blida", "Batna", "Djelfa", "Sétif", "Sidi Bel Abbès", "Biskra",
  "Tébessa", "El Oued", "Skikda", "Tiaret", "Béjaïa", "Tlemcen", "Ouargla", "Béchar", "Mostaganem", "Chlef"
];

export const JOB_CATEGORIES = [
  { id: 'it_tech', name: 'IT & Tech', icon: 'Laptop' },
  { id: 'finance', name: 'Finance', icon: 'DollarSign' },
  { id: 'education_cat', name: 'Education', icon: 'BookOpen' },
  { id: 'healthcare', name: 'Healthcare', icon: 'Activity' },
  { id: 'engineering', name: 'Engineering', icon: 'HardHat' },
  { id: 'sales', name: 'Sales', icon: 'ShoppingCart' },
  { id: 'logistics', name: 'Logistics', icon: 'Truck' },
  { id: 'design', name: 'Design', icon: 'Palette' },
  { id: 'marketing', name: 'Marketing', icon: 'Megaphone' },
  { id: 'legal', name: 'Legal', icon: 'Scale' },
  { id: 'hospitality', name: 'Hospitality', icon: 'Utensils' },
  { id: 'automotive', name: 'Automotive', icon: 'Car' },
  { id: 'laboratory', name: 'Laboratory', icon: 'Beaker' },
  { id: 'maintenance', name: 'Maintenance', icon: 'Wrench' },
  { id: 'industrial', name: 'Industrial', icon: 'Factory' },
  { id: 'management', name: 'Management', icon: 'BarChart3' },
  { id: 'restaurants', name: 'Restaurants', icon: 'Coffee' },
  { id: 'media', name: 'Media', icon: 'Video' },
  { id: 'security', name: 'Security', icon: 'ShieldCheck' },
  { id: 'customer_service', name: 'Customer Service', icon: 'Headphones' },
  { id: 'remote', name: 'Remote Jobs', icon: 'Globe' },
  { id: 'internships', name: 'Internships', icon: 'GraduationCap' },
  { id: 'other', name: 'Other', icon: 'MoreHorizontal' }
];

export const MOCK_JOBS = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    company_name: 'Yassir',
    location: 'Algiers',
    salary_min: 150000,
    salary_max: 250000,
    category: 'it_tech',
    type: 'Full-time',
    description: 'We are looking for a senior full stack developer to join our growing team at Yassir.',
    requirements: ['5+ years experience', 'React', 'Node.js', 'PostgreSQL'],
    created_at: new Date().toISOString(),
    is_active: true
  },
  {
    id: '2',
    title: 'Marketing Manager',
    company_name: 'Ooredoo Algeria',
    location: 'Algiers',
    salary_min: 120000,
    salary_max: 180000,
    category: 'marketing',
    type: 'Full-time',
    description: 'Lead our marketing campaigns and brand strategy in Algeria.',
    requirements: ['Marketing degree', '3+ years experience', 'Fluent in Arabic and French'],
    created_at: new Date().toISOString(),
    is_active: true
  },
  {
    id: '3',
    title: 'Civil Engineer',
    company_name: 'Cosider',
    location: 'Oran',
    salary_min: 90000,
    salary_max: 140000,
    category: 'engineering',
    type: 'Full-time',
    description: 'Supervise construction projects and ensure quality standards.',
    requirements: ['Civil Engineering degree', 'Site management experience'],
    created_at: new Date().toISOString(),
    is_active: true
  },
  {
    id: '4',
    title: 'Financial Analyst',
    company_name: 'BNA Bank',
    location: 'Constantine',
    salary_min: 80000,
    salary_max: 120000,
    category: 'finance',
    type: 'Full-time',
    description: 'Analyze financial data and prepare reports for management.',
    requirements: ['Finance degree', 'Excel proficiency', 'Analytical skills'],
    created_at: new Date().toISOString(),
    is_active: true
  },
  {
    id: '5',
    title: 'Sales Representative',
    company_name: 'Cevital',
    location: 'Bejaia',
    salary_min: 60000,
    salary_max: 90000,
    category: 'sales',
    type: 'Full-time',
    description: 'Manage client relationships and drive sales in the region.',
    requirements: ['Sales experience', 'Driving license', 'Communication skills'],
    created_at: new Date().toISOString(),
    is_active: true
  },
  // Adding more to reach 40...
  ...Array.from({ length: 35 }).map((_, i) => ({
    id: (i + 6).toString(),
    title: `Job Title ${i + 6}`,
    company_name: `Company ${i + 6}`,
    location: ALGERIAN_CITIES[Math.floor(Math.random() * ALGERIAN_CITIES.length)],
    salary_min: 50000 + Math.floor(Math.random() * 100000),
    salary_max: 150000 + Math.floor(Math.random() * 100000),
    category: JOB_CATEGORIES[Math.floor(Math.random() * JOB_CATEGORIES.length)].id,
    type: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Freelance'][Math.floor(Math.random() * 6)],
    description: 'This is a sample job description for a realistic Algerian job posting.',
    requirements: ['Requirement 1', 'Requirement 2', 'Requirement 3'],
    created_at: new Date().toISOString(),
    is_active: true
  }))
];
