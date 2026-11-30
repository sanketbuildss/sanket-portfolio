export const profile = {
  name: 'Sanket Sharma',
  location: 'Kota, Rajasthan, India',

  roles: [
    'Programming Educator',
    'Software Developer',
    'Aspiring Data Analyst',
  ],

  headline: 'Teach. Build. Analyze.',

  about:
    'I am a programming educator and developer with a growing passion for data analytics. I enjoy simplifying complex programming concepts, building practical digital solutions and exploring insights through data.',

  email: 'sanketsharma.web@gmail.com',

  social: {
    github: 'https://github.com/sanketbuildss',
    linkedin: null,
    resume: null,
  },

  experience: [
    {
      company: 'Samyak Computer Classes',
      role: 'Programming Educator',
      startDate: '2026-04',
      endDate: null,
      subjects: ['Python', 'C', 'C++'],
      description:
        'Teaching programming fundamentals, problem-solving, logical thinking and practical coding concepts.',
    },
  ],

  education: [
    {
      title: 'Data Science',
      description: 'Completed Data Science course',
    },
    {
      title: 'Industrial Training Institute',
      description: 'Electrician Trade',
    },
    {
      title: 'Senior Secondary Education',
      description: '12th Standard',
    },
  ],
} as const
