// Initial Mock State for GigNest Platform (Student Profile, Apps, Earnings, Messages)

export const initialStudentProfile = {
  name: 'Priya Sharma',
  title: 'Visual Design & Communication Student',
  university: 'Delhi University · B.Des 3rd Year',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  bio: 'Creative design student passionate about social media storytelling, Gen-Z visual branding, and intuitive mobile interfaces. Balancing freelance client projects with college coursework.',
  availability: 'Available 12–15 hrs / week (Evenings & Weekends)',
  location: 'New Delhi, India',
  hourlyRate: '₹500 / hr',
  verifiedSkills: ['Canva ✓', 'Figma ✓', 'Content Writing ✓', 'Visual Branding ✓', 'Excel ✓'],
  portfolioProjects: [
    {
      id: 'proj-1',
      title: 'College Fest Brand Identity & Social Kit',
      category: 'Branding',
      description: 'Designed a vibrant visual identity for an annual inter-college cultural festival with 4,000+ attendees. Included 12 Instagram carousels, speaker announcement posters, and custom lanyard badges.',
      skills: ['Canva', 'Instagram', 'Branding', 'Typography'],
      link: 'https://behance.net/gallery/campus-fest-brand',
      coverEmoji: '🎨',
      coverColor: '#F0EBFA'
    },
    {
      id: 'proj-2',
      title: 'BudgetNest: Student Expense Tracker Wireframes',
      category: 'UI/UX Design',
      description: 'Mobile prototype addressing the problem of college students splitting canteen and hostel rent expenses without awkward UPI reminders.',
      skills: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping'],
      link: 'https://figma.com/@priya/budgetnest',
      coverEmoji: '📱',
      coverColor: '#E1F5FE'
    },
    {
      id: 'proj-3',
      title: 'Notion Ultimate Semester Planner',
      category: 'Productivity',
      description: 'Created a minimal dark-mode Notion template for college students featuring attendance trackers, assignment deadline countdowns, and exam revision schedules.',
      skills: ['Notion', 'Productivity', 'Graphic Design'],
      link: 'https://priyasharma.gumroad.com/p/semester-planner',
      coverEmoji: '📓',
      coverColor: '#F6EDE6'
    }
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Sameer Verma (Creative Lead)',
      company: 'ScaleCraft Media',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Priya delivered outstanding Canva templates well before our launch deadline. Super communicative and understood student aesthetics instantly!'
    },
    {
      id: 'rev-2',
      author: 'Kavita Das (Senior Editor)',
      company: 'FinNest Tech',
      rating: 4.8,
      date: '1 month ago',
      comment: 'Remarkable turnaround time on financial literacy blog posts. Grammatically flawless and engaging writing.'
    }
  ]
};

export const initialApplications = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Social Media Designer',
    company: 'Zomato Live & Events',
    companyLogoText: 'ZL',
    companyLogoBg: '#FFF0ED',
    companyLogoColor: '#E23744',
    pay: '₹8,000 – ₹12,000 / month',
    appliedDate: 'Sep 17, 2026',
    status: 'Under Review', // 'Under Review', 'Shortlisted', 'Accepted', 'Rejected'
    proposal: 'Hi Rohan! I regularly design campus event graphics and use Canva daily. I would love to bring fresh energy to Zomato Live student campaigns.',
    lastUpdate: 'Yesterday at 3:15 PM'
  },
  {
    id: 'app-2',
    jobId: 'job-6',
    jobTitle: 'UI/UX Mobile Design Intern',
    company: 'NeoBank Youth',
    companyLogoText: 'NB',
    companyLogoBg: '#F3E5F5',
    companyLogoColor: '#7B1FA2',
    pay: '₹10,000 – ₹15,000 / month',
    appliedDate: 'Sep 14, 2026',
    status: 'Shortlisted',
    proposal: 'Hello Aditi! I designed the BudgetNest student expense app prototype on Figma. I can contribute wireframes and user testing immediately.',
    lastUpdate: 'Today at 10:30 AM'
  },
  {
    id: 'app-3',
    jobId: 'job-3',
    jobTitle: 'Student Content & Blog Writer',
    company: 'FinNest Tech',
    companyLogoText: 'FN',
    companyLogoBg: '#F0EBFA',
    companyLogoColor: '#6F5AA8',
    pay: '₹1,500 – ₹3,000 / project',
    appliedDate: 'Sep 08, 2026',
    status: 'Accepted',
    proposal: 'Submitted sample articles on student budgeting tips. Excited to join as a contributing writer!',
    lastUpdate: 'Sep 10, 2026'
  },
  {
    id: 'app-4',
    jobId: 'job-7',
    jobTitle: 'Python Data Extraction & Web Scraper',
    company: 'QuantData Labs',
    companyLogoText: 'QD',
    companyLogoBg: '#E0F2F1',
    companyLogoColor: '#00695C',
    pay: '₹600 – ₹900 / hour',
    appliedDate: 'Aug 28, 2026',
    status: 'Rejected',
    proposal: 'Applied with sample GitHub scraper scripts.',
    lastUpdate: 'Aug 30, 2026'
  }
];

export const initialActiveWork = [
  {
    id: 'work-1',
    title: 'Student Financial Literacy Blog Series',
    client: 'FinNest Tech',
    clientContact: 'Kavita Das',
    deadline: 'Friday, 6:00 PM',
    pay: '₹3,000',
    status: 'In Progress',
    milestones: [
      { id: 'm-1', title: 'Outline & SEO keyword approval', done: true },
      { id: 'm-2', title: 'First draft submission (1,500 words)', done: true },
      { id: 'm-3', title: 'Editorial review & final publish', done: false }
    ]
  },
  {
    id: 'work-2',
    title: 'Instagram Carousel Batch (5 Posts)',
    client: 'ScaleCraft Media',
    clientContact: 'Sameer Verma',
    deadline: 'Next Tuesday',
    pay: '₹5,000',
    status: 'In Progress',
    milestones: [
      { id: 'm-1', title: 'Brand style & color verification', done: true },
      { id: 'm-2', title: 'Carousel graphics export (Figma/Canva)', done: false },
      { id: 'm-3', title: 'Client revision & final handoff', done: false }
    ]
  }
];

export const initialEarnings = {
  total: 24500,
  available: 16500,
  pendingEscrow: 8000,
  thisMonth: 12000,
  transactions: [
    {
      id: 'tx-101',
      title: 'Student Financial Guide Series (Part 1)',
      client: 'FinNest Tech',
      date: 'Sep 12, 2026',
      amount: 2500,
      status: 'Completed',
      paymentMethod: 'UPI (priya@okaxis)'
    },
    {
      id: 'tx-102',
      title: 'Hackathon Event Branding & Poster Suite',
      client: 'Unstop Experiences',
      date: 'Aug 29, 2026',
      amount: 8000,
      status: 'Completed',
      paymentMethod: 'Direct Bank Transfer'
    },
    {
      id: 'tx-103',
      title: 'Social Media Templates Kit (Batch 1)',
      client: 'ScaleCraft Media',
      date: 'Aug 16, 2026',
      amount: 6000,
      status: 'Completed',
      paymentMethod: 'UPI (priya@okaxis)'
    },
    {
      id: 'tx-104',
      title: 'UI Prototype Widget for NeoBank App',
      client: 'NeoBank Youth',
      date: 'In Escrow (Delivery Sep 25)',
      amount: 8000,
      status: 'In Escrow',
      paymentMethod: 'GigNest SafePay Escrow'
    }
  ]
};

export const initialMessages = [
  {
    id: 'conv-1',
    partnerName: 'Rohan Mehta',
    partnerRole: 'Campus Outreach Lead @ Zomato Live',
    partnerAvatar: 'RM',
    partnerAvatarBg: '#FFF0ED',
    partnerAvatarColor: '#E23744',
    jobContext: 'Social Media Designer',
    unread: true,
    lastTime: '11:42 AM',
    messages: [
      { id: 'msg-1', sender: 'them', text: 'Hi Priya! We reviewed your application for the Social Media Designer gig.', time: '11:38 AM' },
      { id: 'msg-2', sender: 'them', text: 'Your campus fest carousel samples look super lively! Are you available to design 3 announcements for next week’s concert?', time: '11:40 AM' },
      { id: 'msg-3', sender: 'me', text: 'Hi Rohan! Thank you so much! Yes, I have slots open this weekend and can start drafting right away.', time: '11:42 AM' }
    ]
  },
  {
    id: 'conv-2',
    partnerName: 'Aditi Rao',
    partnerRole: 'Principal Designer @ NeoBank Youth',
    partnerAvatar: 'AR',
    partnerAvatarBg: '#F3E5F5',
    partnerAvatarColor: '#7B1FA2',
    jobContext: 'UI/UX Mobile Design Intern',
    unread: false,
    lastTime: 'Yesterday',
    messages: [
      { id: 'msg-4', sender: 'them', text: 'Priya, your BudgetNest Figma wireframes caught our attention. The split-expense flow is quite clever.', time: 'Yesterday 4:10 PM' },
      { id: 'msg-5', sender: 'them', text: 'We would love to do a quick 15-minute introductory video chat on Google Meet this Thursday at 4 PM. Does that work?', time: 'Yesterday 4:12 PM' },
      { id: 'msg-6', sender: 'me', text: 'That works great for me Aditi! Looking forward to connecting and learning more about the team.', time: 'Yesterday 4:45 PM' }
    ]
  }
];
