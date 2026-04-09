const icons = {
  rocket: 'M5 19c3.5-1 6.5-4 9-7.5s4-7.5 5-11.5c-4 1-8 2.5-11.5 5S3 10.5 2 14l3 1 1 4Zm0 0 3-3m7-7 3 3',
  user: 'M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-8 8a8 8 0 0 1 16 0',
  briefcase: 'M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7m-9 2h12m-14 0h16v8.5A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z',
  spark: 'm12 3 1.8 4.7L18.5 9l-4.7 1.3L12 15l-1.8-4.7L5.5 9l4.7-1.3Z',
  badge: 'M12 3l7 4v5c0 4.5-2.9 8.7-7 10-4.1-1.3-7-5.5-7-10V7l7-4Z',
  chart: 'M5 19V9m7 10V5m7 14v-7',
  pen: 'm4 20 4.5-1 9.2-9.2a2.1 2.1 0 0 0 0-3L16.2 5.3a2.1 2.1 0 0 0-3 0L4 14.5 3 19.9Z',
  palette: 'M12 4a8 8 0 1 0 0 16h1.2a1.8 1.8 0 0 0 1.8-1.8c0-.8-.5-1.3-.5-2 0-.8.6-1.2 1.4-1.2H17a5 5 0 0 0 0-10Z',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-6 4 4-16',
  video: 'M15 10.5 20 7v10l-5-3.5M4 7.5A1.5 1.5 0 0 1 5.5 6h7A1.5 1.5 0 0 1 14 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 4 16.5Z',
  sheet: 'M8 7h8M8 12h8M8 17h5M6 4h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z',
  wallet: 'M4 8h16M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm10 7h2',
  cap: 'm3 9 9-4 9 4-9 4-9-4Zm3 2.5v4L12 19l6-3.5v-4',
  heart: 'm12 20-1-.9C6 14.6 3 11.8 3 8.4 3 6 4.8 4 7.2 4c1.4 0 2.8.7 3.8 1.8C12 4.7 13.4 4 14.8 4 17.2 4 19 6 19 8.4c0 3.4-3 6.2-8 10.7Z',
  bank: 'M4 10h16M6 10V7.5L12 5l6 2.5V10M7 10v7m5-7v7m5-7v7M4 17h16',
  bulb: 'M12 4a6 6 0 0 1 3.8 10.6c-.9.7-1.3 1.4-1.4 2.4h-4.8c-.1-1-.5-1.7-1.4-2.4A6 6 0 0 1 12 4Zm-2 16h4m-3 0v-3m2 3v-3',
  bolt: 'm13 2-8 11h5l-1 9 8-11h-5l1-9Z',
  globe: 'M3 12h18M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9Zm0 0a9 9 0 0 1 0 18 9 9 0 0 1 0-18Z',
};

export const teenPageContent = {
  seo: {
    title: 'Funngro Teen Page | Earn While You Learn',
    description:
      'Discover premium teen opportunities on Funngro. Work with real companies, build your profile, and start earning while you learn.',
  },
  hero: {
    badge: 'For students who want real-world experience early',
    title: 'Earn While You Learn',
    description:
      'Work with real companies, build a standout portfolio, and start earning money through flexible projects designed for ambitious teen talent.',
    ctaLabel: 'Get Started',
    ctaHref: '#cta',
    secondaryLabel: 'Explore Projects',
    secondaryHref: '#categories',
    highlights: ['Paid work opportunities', 'Mentor-backed growth', 'Portfolio-first experience'],
    stats: [
      { value: '50,00,000+', label: 'Teenlancers building skills and income' },
      { value: '4000+', label: 'Companies posting work and internships' },
      { value: '1000+', label: 'Projects launched across top categories' },
    ],
    panelTitle: 'Teen Growth Path',
    panelItems: [
      {
        title: 'Social Media Sprint',
        subtitle: 'A D2C brand needs reel ideas and weekly posting help.',
        tag: 'Paid project',
        pills: ['Remote', '2 weeks', 'Beginner friendly'],
      },
      {
        title: 'Content Writing Pack',
        subtitle: 'Create blogs, newsletters, and landing copy for a startup.',
        tag: 'Skill building',
        pills: ['Certificate', 'Flexible hours', 'Portfolio piece'],
      },
    ],
  },
  sections: {
    stats: {
      eyebrow: 'How It Works',
      title: 'A simple path from curiosity to your first client win',
      description:
        'Everything is designed to help students move quickly from sign-up to real work without overwhelm.',
      items: [
        {
          title: 'Register',
          description: 'Create your account in minutes and unlock verified opportunities.',
          icon: icons.user,
        },
        {
          title: 'Complete Profile',
          description: 'Showcase your interests, skills, school achievements, and goals.',
          icon: icons.badge,
        },
        {
          title: 'Apply to Projects',
          description: 'Pick gigs that match your strengths and send polished applications.',
          icon: icons.briefcase,
        },
        {
          title: 'Start Earning',
          description: 'Deliver quality work, get reviews, and grow your income and confidence.',
          icon: icons.wallet,
        },
      ],
    },
    benefits: {
      eyebrow: 'Why Teens Love It',
      title: 'Built for students with ambition, not just free time',
      description:
        'Funngro combines practical work, personal branding, and long-term career momentum in one place.',
      items: [
        {
          title: 'Earn Money',
          description: 'Turn your after-school hours into a meaningful source of income.',
          icon: icons.wallet,
        },
        {
          title: 'Gain Experience',
          description: 'Work on real briefs that strengthen your resume before college.',
          icon: icons.chart,
        },
        {
          title: 'Certification',
          description: 'Build trust with companies through recognized proof of completed work.',
          icon: icons.cap,
        },
        {
          title: 'Passion to Profession',
          description: 'Transform hobbies and digital skills into a serious career direction.',
          icon: icons.heart,
        },
      ],
    },
    categories: {
      eyebrow: 'Categories',
      title: 'Choose from high-demand projects across digital skills',
      description:
        'Start in a category you already enjoy and grow into more advanced, better-paying work.',
      items: [
        {
          title: 'Social Media Marketing',
          description: 'Create content calendars, growth ideas, captions, and campaign support.',
          meta: 'Creator economy',
          icon: icons.spark,
        },
        {
          title: 'Content Writing',
          description: 'Write blogs, website copy, newsletters, and SEO-ready articles.',
          meta: 'Storytelling',
          icon: icons.pen,
        },
        {
          title: 'Graphic Design',
          description: 'Design posters, thumbnails, social posts, and brand assets.',
          meta: 'Visual design',
          icon: icons.palette,
        },
        {
          title: 'App Development',
          description: 'Support product teams with UI builds, testing, and frontend tasks.',
          meta: 'Tech projects',
          icon: icons.code,
        },
        {
          title: 'Video Editing',
          description: 'Craft reels, shorts, explainers, and promotional edits for modern brands.',
          meta: 'Short-form video',
          icon: icons.video,
        },
        {
          title: 'Data Entry',
          description: 'Help teams organize research, CRM updates, and structured spreadsheets.',
          meta: 'Operations support',
          icon: icons.sheet,
        },
      ],
    },
    process: null,
    examples: null,
    testimonials: {
      eyebrow: 'Teen Stories',
      title: 'Student testimonials from meaningful first projects',
      description:
        'These are the kinds of early wins that build confidence, portfolios, and future opportunities.',
      items: [
        {
          name: 'Aarav Sharma',
          role: 'Teenlancer, Social Media',
          company: 'Worked with a fitness startup',
          quote:
            'I earned my first payout within a month and finally had real project experience to show in my applications.',
        },
        {
          name: 'Ira Mehta',
          role: 'Teenlancer, Content Writing',
          company: 'Worked with an edtech brand',
          quote:
            'The projects felt professional, but the platform made the process approachable for someone starting out.',
        },
        {
          name: 'Kabir Patel',
          role: 'Teenlancer, Video Editing',
          company: 'Worked with a creator agency',
          quote:
            'Funngro helped me turn editing from a hobby into a paid skill I can keep growing over time.',
        },
      ],
    },
  },
  trustedCompanies: {
    eyebrow: 'Trusted Companies',
    title: 'Brands and startups love discovering fresh talent here',
    description:
      'A sample of the kinds of fast-growing teams students can support through the platform.',
    items: ['Growify', 'Nova Retail', 'PixelMint', 'BlueOrbit', 'SkillSpring'],
  },
  faqItems: [
    {
      question: 'Who can join the Teen Page?',
      answer:
        'Students and teens who want to build experience, earn money, and work on guided real-world projects can sign up and create a profile.',
    },
    {
      question: 'Do I need professional experience first?',
      answer:
        'No. Many projects are designed for motivated beginners with digital skills, curiosity, and a willingness to learn quickly.',
    },
    {
      question: 'How do payouts and proof of work happen?',
      answer:
        'Students complete project milestones with companies and build a visible track record through completed work, reviews, and certificates.',
    },
    {
      question: 'Can I balance projects with school?',
      answer:
        'Yes. The platform focuses on flexible, manageable work formats so students can learn and earn without losing academic balance.',
    },
  ],
  cta: {
    eyebrow: 'Start Your Journey',
    title: 'Build skills, income, and confidence before everyone else catches up',
    description:
      'Create your profile, discover real company briefs, and start turning your strengths into opportunities that compound over time.',
    primaryLabel: 'Get Started',
    primaryHref: '#top',
    secondaryLabel: 'See Opportunities',
    secondaryHref: '#categories',
  },
};

export const companyPageContent = {
  seo: {
    title: 'Funngro Company Page | Hire Smart Teen Talent',
    description:
      'Hire smart teen talent through Funngro. Access cost-effective, fast-learning creators and digital contributors for modern projects.',
  },
  hero: {
    badge: 'For startups and teams that need agile digital execution',
    title: 'Hire Smart Teen Talent',
    description:
      'Tap into a new generation of fast-learning creators, marketers, designers, and builders ready to support real business outcomes.',
    ctaLabel: 'Post Project',
    ctaHref: '#cta',
    secondaryLabel: 'View Services',
    secondaryHref: '#services',
    highlights: ['Cost-effective execution', 'Fresh digital instincts', 'Flexible project-based hiring'],
    stats: [
      { value: '48 hrs', label: 'Average time to discover shortlisted teen talent' },
      { value: '4.8/5', label: 'Average company satisfaction on project outcomes' },
      { value: '70%', label: 'Projects returning for repeat collaboration' },
    ],
    panelTitle: 'Company Hiring Board',
    panelItems: [
      {
        title: 'Website Landing Refresh',
        subtitle: 'Need a modern landing page and visual asset cleanup for launch.',
        tag: 'Design + Dev',
        pills: ['₹5000', '1 week', 'Startup ready'],
      },
      {
        title: 'Content + Social Bundle',
        subtitle: 'Need captions, campaign ideas, and content support for a new product drop.',
        tag: 'Growth',
        pills: ['₹2000', 'Fast turnaround', 'Remote'],
      },
    ],
  },
  sections: {
    stats: {
      eyebrow: 'Why Choose Teens',
      title: 'Why smart companies are opening the door earlier',
      description:
        'Teen talent brings a mix of creative instinct, digital fluency, and fresh perspective that modern teams can move on quickly.',
      items: [
        {
          title: 'Cost-effective',
          description: 'Complete focused digital projects without the overhead of larger agency retainers.',
          icon: icons.bank,
        },
        {
          title: 'Innovative Ideas',
          description: 'Get platform-native insights from a generation that understands online behavior deeply.',
          icon: icons.bulb,
        },
        {
          title: 'Fast Learners',
          description: 'Teen contributors adapt rapidly to briefs, tools, and evolving digital workflows.',
          icon: icons.bolt,
        },
        {
          title: 'High Ownership',
          description: 'With clear scopes, motivated teen talent often brings impressive commitment and energy.',
          icon: icons.rocket,
        },
      ],
    },
    benefits: {
      eyebrow: 'Services',
      title: 'Flexible services for modern, fast-moving business needs',
      description:
        'Whether you need launch support, content help, or digital execution, projects can be matched to the right teenlancers quickly.',
      items: [
        {
          title: 'Website Design',
          description: 'Landing pages, UI mockups, edits, and support for conversion-focused refreshes.',
          icon: icons.globe,
        },
        {
          title: 'Social Media Marketing',
          description: 'Campaign support, content planning, reels strategy, and channel execution.',
          icon: icons.spark,
        },
        {
          title: 'Content Writing',
          description: 'Blogs, web copy, product descriptions, and audience-friendly storytelling.',
          icon: icons.pen,
        },
        {
          title: 'Video Creation',
          description: 'Short-form edits, product snippets, creator assets, and social-first video content.',
          icon: icons.video,
        },
      ],
    },
    categories: null,
    examples: {
      eyebrow: 'Project Examples',
      title: 'Realistic scopes with clear starting budgets',
      description:
        'Use these sample packages to benchmark project size, pricing, and outcomes for your next brief.',
      items: [
        {
          title: 'Instagram Content Sprint',
          description: 'A week of captions, post ideas, and engagement support for a launch campaign.',
          price: '₹2000',
          timeline: '5 days',
          icon: icons.spark,
        },
        {
          title: 'Landing Page Copy Pack',
          description: 'Headline options, benefits copy, and a clean narrative flow for one page.',
          price: '₹3000',
          timeline: '4 days',
          icon: icons.pen,
        },
        {
          title: 'Brand Visual Starter Kit',
          description: 'Social templates, promo creatives, and simple visual consistency assets.',
          price: '₹5000',
          timeline: '1 week',
          icon: icons.palette,
        },
        {
          title: 'Video Reel Bundle',
          description: 'Edited short-form videos for campaigns, testimonials, or product storytelling.',
          price: '₹5000',
          timeline: '6 days',
          icon: icons.video,
        },
      ],
    },
    process: {
      eyebrow: 'Process',
      title: 'A clear workflow from project brief to completed delivery',
      description:
        'The company experience is built for speed, clarity, and easy collaboration with curated teen talent.',
      items: [
        {
          title: 'Register',
          description: 'Create a company account and share what kind of work you need help with.',
          icon: icons.user,
        },
        {
          title: 'Post Project',
          description: 'Define scope, budget, timelines, and the skills you want to prioritize.',
          icon: icons.sheet,
        },
        {
          title: 'Hire Teens',
          description: 'Review profiles, shortlist candidates, and choose the right fit quickly.',
          icon: icons.briefcase,
        },
        {
          title: 'Get Work Done',
          description: 'Collaborate, review deliverables, and scale successful teen talent relationships.',
          icon: icons.rocket,
        },
      ],
    },
    testimonials: {
      eyebrow: 'Company Feedback',
      title: 'Companies are finding surprising depth in young talent',
      description:
        'The right brief and structure can unlock strong outcomes from highly motivated teen contributors.',
      items: [
        {
          name: 'Neha Sethi',
          role: 'Founder',
          company: 'Growify',
          quote:
            'The turnaround was faster than expected and the ideas felt native to the audience we wanted to reach.',
        },
        {
          name: 'Rohan Bansal',
          role: 'Marketing Lead',
          company: 'Nova Retail',
          quote:
            'We used Funngro for content support and ended up discovering reliable young talent we rehired again.',
        },
        {
          name: 'Sana Qureshi',
          role: 'Product Manager',
          company: 'PixelMint',
          quote:
            'For scoped digital projects, the value was excellent and the collaboration stayed structured throughout.',
        },
      ],
    },
  },
  trustedCompanies: null,
  faqItems: null,
  cta: {
    eyebrow: 'Launch Your Next Project',
    title: 'Build with fresh talent that moves quickly and thinks digitally first',
    description:
      'Post your brief, review high-potential teen profiles, and create a flexible execution engine for modern digital work.',
    primaryLabel: 'Post Project',
    primaryHref: '#top',
    secondaryLabel: 'Talk to Team',
    secondaryHref: '#services',
  },
};
