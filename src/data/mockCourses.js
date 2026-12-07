// Practical Student Courses & Free Learning Materials for GigNest (Learn -> Earn Bridge)
export const initialCourses = [
  {
    id: 'course-canva',
    title: 'Canva for Beginners',
    category: 'Design',
    level: 'Beginner',
    duration: '2.5 hours',
    rating: 4.9,
    reviewCount: 382,
    icon: '🎨',
    bgGradient: 'linear-gradient(135deg, #F0EBFA 0%, #E8D5C4 100%)',
    badgeUnlocked: 'Canva ✓',
    badgeColor: '#6F5AA8',
    enrolledCount: 1420,
    description: 'Master practical Canva workflows: create scroll-stopping Instagram posts, event posters, resumes, and brand kits that employers actually pay for.',
    skillsLearned: ['Canva', 'Social Media Graphics', 'Visual Branding', 'Color Harmony'],
    linkedJobCategories: ['Design', 'Social Media', 'Marketing'],
    videoTutorials: [
      {
        title: 'Canva Official YouTube Channel & Beginner Tutorials',
        channel: 'Canva Official',
        duration: 'Playlist',
        type: 'YouTube Channel',
        url: 'https://www.youtube.com/@canva/playlists'
      },
      {
        title: 'Canva Full Course for Beginners (Step-by-Step)',
        channel: 'YouTube Search · Curated',
        duration: '2h 15m',
        type: 'Full Video',
        url: 'https://www.youtube.com/results?search_query=canva+full+course+for+beginners'
      },
      {
        title: 'Instagram Carousel & Brand Kit Design in Canva',
        channel: 'YouTube Search · Curated',
        duration: '35 mins',
        type: 'Tutorial',
        url: 'https://www.youtube.com/results?search_query=canva+instagram+carousel+design+tutorial'
      }
    ],
    freeResources: [
      {
        title: 'Canva Design School (Free Certificate Courses)',
        provider: 'Canva',
        type: 'Free Course + Certificate',
        description: 'Official interactive lessons covering Canva Essentials, Graphic Design Basics, and Social Media.',
        url: 'https://www.canva.com/designschool/'
      },
      {
        title: 'Canva Color Palette & Font Combinations Guide',
        provider: 'Canva Colors',
        type: 'Free Tool',
        description: 'Explore ready-to-use color palettes, color wheel theory, and font pairings for client work.',
        url: 'https://www.canva.com/colors/'
      },
      {
        title: 'Unsplash Free High-Res Stock Photos',
        provider: 'Unsplash',
        type: 'Free Assets',
        description: 'Royalty-free photography you can drop directly into your Canva posters and pitch decks.',
        url: 'https://unsplash.com/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Interface & Canvas Essentials',
        duration: '20 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=canva+interface+basics+tutorial+for+beginners',
        notes: 'Learn frames, grids, alignment guides, and keyboard shortcuts for fast student workflows.'
      },
      {
        id: 'm2',
        title: 'Typography Pairing & Palette Selection',
        duration: '35 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=canva+typography+color+palette+tutorial',
        notes: 'Pair clean display + body fonts and apply 60-30-10 brand color balance.'
      },
      {
        id: 'm3',
        title: 'Designing High-Converting Instagram Carousels',
        duration: '40 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=canva+instagram+carousel+tutorial',
        notes: 'Build seamless multi-slide carousels with strong visual hierarchy and call-to-action slides.'
      },
      {
        id: 'm4',
        title: 'Creating Brand Kits & Pitch Presentation Decks',
        duration: '30 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=canva+brand+kit+presentation+deck+tutorial',
        notes: 'Package logos, color hex codes, and reusable templates for startups and campus clubs.'
      },
      {
        id: 'm5',
        title: 'Exporting High-Res Assets & Client Delivery',
        duration: '25 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+export+print+pdf+png+canva+client',
        notes: 'Export PNG, SVG, transparent backgrounds, and share editable template links with clients.'
      }
    ],
    defaultProgress: 75
  },
  {
    id: 'course-freelancing',
    title: 'Freelancing 101: Your First Paying Client',
    category: 'Business',
    level: 'Beginner',
    duration: '1.5 hours',
    rating: 4.8,
    reviewCount: 512,
    icon: '💼',
    bgGradient: 'linear-gradient(135deg, #F6EDE6 0%, #F0EBFA 100%)',
    badgeUnlocked: 'Freelancing 101 ✓',
    badgeColor: '#4A3625',
    enrolledCount: 2310,
    description: 'Step-by-step guide to writing winning proposals, pricing student work in INR, navigating contracts, setting up UPI payments, and collecting glowing testimonials.',
    skillsLearned: ['Client Pitching', 'Pricing Strategy', 'Freelance Contracts', 'Invoice & UPI Setup'],
    linkedJobCategories: ['Content Writing', 'Design', 'Video Editing', 'Development'],
    videoTutorials: [
      {
        title: 'Freelancing for Beginners: How to Get Your First Client',
        channel: 'YouTube Search · Curated',
        duration: 'Playlist',
        type: 'YouTube Playlist',
        url: 'https://www.youtube.com/results?search_query=freelancing+for+beginners+first+client+playlist'
      },
      {
        title: 'How to Price Your Freelance Work & Write Proposals',
        channel: 'YouTube Search · Curated',
        duration: '45 mins',
        type: 'Video Guide',
        url: 'https://www.youtube.com/results?search_query=how+to+write+winning+freelance+proposal+pricing'
      },
      {
        title: 'Freelancing in India as a College Student (Roadmap)',
        channel: 'YouTube Search · Curated',
        duration: '30 mins',
        type: 'Student Guide',
        url: 'https://www.youtube.com/results?search_query=freelancing+for+college+students+india'
      }
    ],
    freeResources: [
      {
        title: 'Indie Hackers & Freelance Proposal Templates',
        provider: 'Notion Community',
        type: 'Free Templates',
        description: 'Copy-ready freelance proposal, scope-of-work, and client onboarding templates.',
        url: 'https://www.notion.so/templates/category/freelance'
      },
      {
        title: 'Free Invoice Generator for Student Freelancers',
        provider: 'Invoice Simple / Zoho',
        type: 'Free Tool',
        description: 'Generate clean PDF invoices with UPI ID details for Indian startups and agencies.',
        url: 'https://www.zoho.com/in/invoice/free-invoice-generator/'
      },
      {
        title: 'Google Digital Garage: Fundamentals of Business Communication',
        provider: 'Google Skillshop',
        type: 'Free Training',
        description: 'Sharpen client emails, stakeholder updates, and professional pitching.',
        url: 'https://skillshop.withgoogle.com/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Understanding Your Value as a Student',
        duration: '15 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=freelance+mindset+beginner+value',
        notes: 'Identify your top marketable skill and package it as a clear outcome for small businesses.'
      },
      {
        id: 'm2',
        title: 'How to Price Hourly vs Project Based in INR',
        duration: '20 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=freelance+pricing+hourly+vs+project+india',
        notes: 'Calculate fair beginner project rates in INR and structure 50% advance / 50% delivery milestones.'
      },
      {
        id: 'm3',
        title: 'Writing Proposals that Win 80% Response Rate',
        duration: '25 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+write+freelance+proposals+that+win',
        notes: 'Use the Hook → Proof → Mini-Plan formula in under 150 words.'
      },
      {
        id: 'm4',
        title: 'Protecting Yourself with Simple Escrow Agreements',
        duration: '15 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=freelance+contract+basics+scope+creep',
        notes: 'Define revision limits (2 free rounds) and deliverable timelines before starting work.'
      },
      {
        id: 'm5',
        title: 'Turning 1 Gig into a Recurring Monthly Retainer',
        duration: '15 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+get+retainer+clients+freelance',
        notes: 'Send proactive monthly reports and suggest next-month deliverables to lock in steady income.'
      }
    ],
    defaultProgress: 40
  },
  {
    id: 'course-portfolio',
    title: 'Build Your First Student Portfolio',
    category: 'Design',
    level: 'Beginner',
    duration: '3 hours',
    rating: 4.9,
    reviewCount: 294,
    icon: '✨',
    bgGradient: 'linear-gradient(135deg, #E8D5C4 0%, #FFFCFA 100%)',
    badgeUnlocked: 'Portfolio Ready ✓',
    badgeColor: '#6D4C30',
    enrolledCount: 980,
    description: 'Have zero formal experience? Learn how to turn college club projects, course assignments, and mock redesigns into proof of work that lands paid gigs.',
    skillsLearned: ['Portfolio Curation', 'Case Study Writing', 'Figma Presentation', 'Proof of Work'],
    linkedJobCategories: ['Design', 'Development', 'Content Writing'],
    videoTutorials: [
      {
        title: 'How to Build a Portfolio With Zero Experience',
        channel: 'YouTube Search · Curated',
        duration: 'Playlist',
        type: 'YouTube Playlist',
        url: 'https://www.youtube.com/results?search_query=how+to+build+a+portfolio+with+no+experience'
      },
      {
        title: 'Writing UX & Design Case Studies That Get Hired',
        channel: 'Figma Official',
        duration: '35 mins',
        type: 'YouTube Channel',
        url: 'https://www.youtube.com/@Figma/playlists'
      },
      {
        title: 'Create a Free Portfolio Website in 30 Minutes (Notion / GitHub)',
        channel: 'YouTube Search · Curated',
        duration: '30 mins',
        type: 'Tutorial',
        url: 'https://www.youtube.com/results?search_query=free+student+portfolio+website+notion+github'
      }
    ],
    freeResources: [
      {
        title: 'Figma Community Free Portfolio & Mockup Templates',
        provider: 'Figma Community',
        type: 'Free Templates',
        description: 'Duplicate device mockups, case study decks, and portfolio grids for free.',
        url: 'https://www.figma.com/community'
      },
      {
        title: 'Behance Free Portfolio Hosting',
        provider: 'Adobe Behance',
        type: 'Free Hosting',
        description: 'Publish visual design, branding, and video case studies with zero hosting fees.',
        url: 'https://www.behance.net/'
      },
      {
        title: 'GitHub Pages Free Static Portfolio Hosting',
        provider: 'GitHub',
        type: 'Free Hosting',
        description: 'Host your personal HTML/CSS/React developer or designer portfolio for free.',
        url: 'https://pages.github.com/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Selecting Your 3 Best Projects',
        duration: '25 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=choosing+best+projects+for+portfolio',
        notes: 'Quality beats quantity: curate 3 diverse projects matching the gigs you want.'
      },
      {
        id: 'm2',
        title: 'Formatting Case Studies: Problem, Solution, Outcome',
        duration: '45 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+write+design+case+study',
        notes: 'Tell a clear 60-second story showing before/after visuals and measurable impact.'
      },
      {
        id: 'm3',
        title: 'Creating Interactive Clickable Mockups',
        duration: '40 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=figma+device+mockups+prototype+tutorial',
        notes: 'Present mobile and desktop screenshots cleanly inside realistic device frames.'
      },
      {
        id: 'm4',
        title: 'Publishing Your Mini-Portfolio on GigNest',
        duration: '30 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=notion+portfolio+template+tutorial',
        notes: 'Upload live links, tags, and crisp 2-line project summaries in your GigNest Profile.'
      },
      {
        id: 'm5',
        title: 'Sharing Your Portfolio Link with Potential Clients',
        duration: '20 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=cold+outreach+portfolio+students',
        notes: 'Send tailored 1-link previews when applying to startups and campus agencies.'
      }
    ],
    defaultProgress: 0
  },
  {
    id: 'course-smm',
    title: 'Social Media Marketing & Growth',
    category: 'Marketing',
    level: 'Intermediate',
    duration: '4 hours',
    rating: 4.7,
    reviewCount: 418,
    icon: '🚀',
    bgGradient: 'linear-gradient(135deg, #F0EBFA 0%, #E1F5FE 100%)',
    badgeUnlocked: 'Growth Marketer ✓',
    badgeColor: '#0277BD',
    enrolledCount: 1650,
    description: 'Understand the Instagram algorithm, content calendar planning, hooks that retain 70%+ retention, and community management for brands and local businesses.',
    skillsLearned: ['Social Media Strategy', 'Content Calendars', 'Analytics & Insights', 'Copywriting'],
    linkedJobCategories: ['Social Media', 'Marketing', 'Content Writing'],
    videoTutorials: [
      {
        title: 'Social Media Marketing Full Course (freeCodeCamp / HubSpot)',
        channel: 'YouTube Search · Curated',
        duration: 'Playlist',
        type: 'YouTube Playlist',
        url: 'https://www.youtube.com/results?search_query=social+media+marketing+full+course+playlist'
      },
      {
        title: 'Instagram Growth Strategy & Reels Algorithm Explained',
        channel: 'YouTube Search · Curated',
        duration: '45 mins',
        type: 'Strategy Video',
        url: 'https://www.youtube.com/results?search_query=instagram+reels+growth+strategy+tutorial'
      },
      {
        title: 'How to Build a 30-Day Content Calendar for Clients',
        channel: 'YouTube Search · Curated',
        duration: '25 mins',
        type: 'Workflow',
        url: 'https://www.youtube.com/results?search_query=social+media+content+calendar+tutorial'
      }
    ],
    freeResources: [
      {
        title: 'HubSpot Academy: Social Media Marketing Certification',
        provider: 'HubSpot Academy',
        type: 'Free Course + Certificate',
        description: 'Globally recognized free certification covering strategy, social listening, and ROI.',
        url: 'https://academy.hubspot.com/courses/social-media'
      },
      {
        title: 'Buffer Free Social Media Resources & Blog',
        provider: 'Buffer',
        type: 'Free Guides',
        description: 'Data-backed playbooks on engagement metrics, posting times, and content calendars.',
        url: 'https://buffer.com/resources/'
      },
      {
        title: 'Google Skillshop: Digital Marketing Fundamentals',
        provider: 'Google',
        type: 'Free Certification',
        description: 'Free modules on audience targeting, analytics, and campaign measurement.',
        url: 'https://skillshop.withgoogle.com/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Decoding the Algorithm: Saves, Shares & Watch Time',
        duration: '35 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=social+media+algorithm+saves+shares+retention',
        notes: 'Optimize content for shares and saves rather than vanity likes.'
      },
      {
        id: 'm2',
        title: 'Building a 30-Day Content Pillar Schedule',
        duration: '50 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=content+pillars+social+media+calendar',
        notes: 'Balance Educate, Entertain, Inspire, and Convert pillars across weekly posts.'
      },
      {
        id: 'm3',
        title: 'Auditing a Brand’s Social Presence',
        duration: '45 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+do+a+social+media+audit',
        notes: 'Spot bio, visual consistency, and hashtag/caption gaps to pitch local brands.'
      },
      {
        id: 'm4',
        title: 'Measuring ROI & Creating Monthly Client Reports',
        duration: '40 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=social+media+analytics+client+report',
        notes: 'Summarize reach, engagement rate, and top-performing posts in a 1-page client deck.'
      }
    ],
    defaultProgress: 0
  },
  {
    id: 'course-video',
    title: 'Short-Form Video Editing (CapCut & Premiere)',
    category: 'Video Editing',
    level: 'Beginner',
    duration: '2.5 hours',
    rating: 4.9,
    reviewCount: 630,
    icon: '🎬',
    bgGradient: 'linear-gradient(135deg, #FFF3E0 0%, #F0EBFA 100%)',
    badgeUnlocked: 'Video Editor ✓',
    badgeColor: '#E65100',
    enrolledCount: 2180,
    description: 'Turn raw footage into high-retention vertical Reels and Shorts. Master speed ramps, kinetic captions, sound design, and viral b-roll timing.',
    skillsLearned: ['CapCut Desktop', 'Premiere Pro Basics', 'Kinetic Subtitles', 'Sound Design'],
    linkedJobCategories: ['Video Editing', 'Social Media'],
    videoTutorials: [
      {
        title: 'CapCut Official Tutorials & Editing Tips',
        channel: 'CapCut Official',
        duration: 'Playlist',
        type: 'YouTube Channel',
        url: 'https://www.youtube.com/@CapCutofficial/playlists'
      },
      {
        title: 'CapCut Video Editing Full Course for Beginners (PC & Mobile)',
        channel: 'YouTube Search · Curated',
        duration: '1h 45m',
        type: 'Full Course',
        url: 'https://www.youtube.com/results?search_query=capcut+video+editing+full+course+beginners'
      },
      {
        title: 'Premiere Pro Free Beginner Course (Reels & YouTube)',
        channel: 'YouTube Search · Curated',
        duration: '2h 30m',
        type: 'Full Course',
        url: 'https://www.youtube.com/results?search_query=premiere+pro+full+course+for+beginners'
      }
    ],
    freeResources: [
      {
        title: 'Pexels Free Stock Videos & B-Roll Library',
        provider: 'Pexels',
        type: 'Free Footage',
        description: 'Download vertical & horizontal HD stock clips with zero copyright worries.',
        url: 'https://www.pexels.com/videos/'
      },
      {
        title: 'Mixkit Free Sound Effects & Background Music',
        provider: 'Mixkit',
        type: 'Free Audio SFX',
        description: 'Whooshes, pops, risers, and royalty-free beats for dynamic Reels & Shorts.',
        url: 'https://mixkit.co/free-sound-effects/'
      },
      {
        title: 'DaVinci Resolve Free Training & Software',
        provider: 'Blackmagic Design',
        type: 'Free Pro Editor',
        description: 'Official free training books and pro-grade desktop editing software.',
        url: 'https://www.blackmagicdesign.com/products/davinciresolve/training'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Setting Up 9:16 Vertical Workspaces',
        duration: '20 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=capcut+9+16+vertical+reel+settings',
        notes: 'Configure 1080x1920 60fps timelines and safe margins for Instagram/YouTube Shorts UI.'
      },
      {
        id: 'm2',
        title: 'The First 3 Seconds: Crafting Scroll-Stopping Hooks',
        duration: '35 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=video+editing+hooks+retention+reels',
        notes: 'Use J-cuts, zoom keyframes, and visual pattern interrupts every 2–3 seconds.'
      },
      {
        id: 'm3',
        title: 'Auto-Captions, Kinetic Text & Emoji Animations',
        duration: '40 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=kinetic+captions+subtitles+capcut+tutorial',
        notes: 'Style high-contrast readable captions timed cleanly to speaker cadence.'
      },
      {
        id: 'm4',
        title: 'Sound Design & Layering SFX Like a Pro',
        duration: '30 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=sound+design+sfx+tutorial+short+form+video',
        notes: 'Balance voiceover (-6dB), music (-22dB), and subtle transition SFX.'
      }
    ],
    defaultProgress: 0
  },
  {
    id: 'course-writing',
    title: 'Content Writing & SEO Essentials',
    category: 'Content Writing',
    level: 'Beginner',
    duration: '2 hours',
    rating: 4.8,
    reviewCount: 340,
    icon: '✍️',
    bgGradient: 'linear-gradient(135deg, #FBF8F5 0%, #E8D5C4 100%)',
    badgeUnlocked: 'Content Writing ✓',
    badgeColor: '#6D4C30',
    enrolledCount: 1290,
    description: 'Write engaging blog posts, website copy, and newsletter editions that rank on Google and read naturally like an authentic human conversation.',
    skillsLearned: ['Content Writing', 'SEO Keywords', 'Headline Writing', 'Editorial Editing'],
    linkedJobCategories: ['Content Writing', 'Marketing'],
    videoTutorials: [
      {
        title: 'Ahrefs Academy & SEO Writing YouTube Playlist',
        channel: 'Ahrefs Official',
        duration: 'Playlist',
        type: 'YouTube Playlist',
        url: 'https://www.youtube.com/@AhrefsCom/playlists'
      },
      {
        title: 'SEO Writing Full Course for Beginners',
        channel: 'YouTube Search · Curated',
        duration: '1h 30m',
        type: 'Full Video',
        url: 'https://www.youtube.com/results?search_query=seo+content+writing+full+course+beginners'
      },
      {
        title: 'Copywriting Basics: Headlines & Hooks That Convert',
        channel: 'YouTube Search · Curated',
        duration: '25 mins',
        type: 'Tutorial',
        url: 'https://www.youtube.com/results?search_query=copywriting+for+beginners+tutorial'
      }
    ],
    freeResources: [
      {
        title: "Moz Beginner's Guide to SEO",
        provider: 'Moz',
        type: 'Free Handbook',
        description: 'The classic, easy-to-read guide to search intent, keywords, and on-page SEO.',
        url: 'https://moz.com/beginners-guide-to-seo'
      },
      {
        title: 'Ahrefs Academy Free SEO & Content Courses',
        provider: 'Ahrefs',
        type: 'Free Video Courses',
        description: 'Learn keyword research, blog structure, and content marketing for free.',
        url: 'https://ahrefs.com/academy'
      },
      {
        title: 'Hemingway Editor (Free Readability Checker)',
        provider: 'Hemingway App',
        type: 'Free Writing Tool',
        description: 'Highlight passive voice and wordy sentences to make client copy crisp.',
        url: 'https://hemingwayapp.com/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Hook, Line & Sinker: Writing Irresistible Openers',
        duration: '25 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+write+blog+introduction+hook',
        notes: 'Use the PAS (Problem-Agitate-Solve) intro to keep readers scrolling past line 3.'
      },
      {
        id: 'm2',
        title: 'Keyword Research Without Expensive Tools',
        duration: '30 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=free+keyword+research+tutorial+google',
        notes: 'Use Google Autocomplete, People Also Ask, and Google Trends to find real search intent.'
      },
      {
        id: 'm3',
        title: 'Structuring Scannable Blog Posts with Subheadings',
        duration: '35 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=how+to+structure+seo+blog+post',
        notes: 'Format H2/H3 hierarchies, bulleted takeaways, and natural internal links.'
      },
      {
        id: 'm4',
        title: 'Self-Editing & Proofreading Checklist',
        duration: '20 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=proofreading+self+editing+tips+writers',
        notes: 'Cut filler words by 20% and verify tone before submitting client drafts.'
      }
    ],
    defaultProgress: 0
  },
  {
    id: 'course-figma',
    title: 'Figma UI/UX Design Essentials',
    category: 'Design',
    level: 'Beginner',
    duration: '3 hours',
    rating: 4.9,
    reviewCount: 475,
    icon: '📐',
    bgGradient: 'linear-gradient(135deg, #EDE7F6 0%, #E3F2FD 100%)',
    badgeUnlocked: 'Figma ✓',
    badgeColor: '#5E35B1',
    enrolledCount: 1840,
    description: 'Design modern mobile apps, landing pages, and clickable prototypes in Figma using Auto Layout, components, and reusable design tokens.',
    skillsLearned: ['Figma', 'Auto Layout', 'UI Components', 'Prototyping'],
    linkedJobCategories: ['Design', 'Development'],
    videoTutorials: [
      {
        title: 'Figma Official Beginners Tutorial Playlist',
        channel: 'Figma Official',
        duration: 'Playlist',
        type: 'YouTube Playlist',
        url: 'https://www.youtube.com/@Figma/playlists'
      },
      {
        title: 'Figma Tutorial for UI Design - Full Course (freeCodeCamp)',
        channel: 'freeCodeCamp.org',
        duration: 'Full Course',
        type: 'YouTube Course',
        url: 'https://www.youtube.com/results?search_query=Figma+Tutorial+for+UI+Design+freeCodeCamp'
      },
      {
        title: 'Figma Auto Layout & Components Masterclass',
        channel: 'YouTube Search · Curated',
        duration: '40 mins',
        type: 'Tutorial',
        url: 'https://www.youtube.com/results?search_query=figma+auto+layout+components+tutorial'
      }
    ],
    freeResources: [
      {
        title: 'Figma Resource Library & UI Design Guides',
        provider: 'Figma',
        type: 'Official Guides',
        description: 'Interactive guides, UI design fundamentals, and design system playbooks.',
        url: 'https://www.figma.com/resource-library'
      },
      {
        title: 'Laws of UX (Free Psychology Principles)',
        provider: 'Laws of UX',
        type: 'Free Reference',
        description: 'Essential usability heuristics every UI/UX student designer should know.',
        url: 'https://lawsofux.com/'
      },
      {
        title: 'Lucide & Feather Open-Source Icons',
        provider: 'Lucide',
        type: 'Free UI Icons',
        description: 'Clean SVG icon packs ready to copy into Figma frames.',
        url: 'https://lucide.dev/icons/'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Frames, Grids & Responsive Constraints',
        duration: '35 mins',
        completed: true,
        videoUrl: 'https://www.youtube.com/results?search_query=figma+frames+grids+constraints+tutorial',
        notes: 'Set up 8pt spacing grids for mobile (390px) and desktop (1440px) screens.'
      },
      {
        id: 'm2',
        title: 'Mastering Auto Layout for Flexible Cards & Navbars',
        duration: '45 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=figma+auto+layout+explained',
        notes: 'Build responsive navbars, buttons, and cards that adapt across screen sizes.'
      },
      {
        id: 'm3',
        title: 'Reusable Components, Variants & Color Styles',
        duration: '50 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=figma+components+variants+tutorial',
        notes: 'Create scalable button states and card variants like a product designer.'
      },
      {
        id: 'm4',
        title: 'Interactive Prototyping & Developer Handoff',
        duration: '35 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=figma+prototyping+handoff+tutorial',
        notes: 'Wire clickable flows and share clean inspect links with developers.'
      }
    ],
    defaultProgress: 25
  },
  {
    id: 'course-python',
    title: 'Python & Web Automation Basics',
    category: 'Development',
    level: 'Beginner',
    duration: '3 hours',
    rating: 4.8,
    reviewCount: 520,
    icon: '🐍',
    bgGradient: 'linear-gradient(135deg, #E8F5E9 0%, #F0EBFA 100%)',
    badgeUnlocked: 'Python Basics ✓',
    badgeColor: '#2E7D32',
    enrolledCount: 1960,
    description: 'Automate spreadsheets, scrape public web data cleanly, and build small Python utility scripts that startups hire students to automate.',
    skillsLearned: ['Python', 'Web Scraping', 'CSV Automation', 'APIs'],
    linkedJobCategories: ['Development', 'Data'],
    videoTutorials: [
      {
        title: 'Python for Everybody — Full Course (freeCodeCamp)',
        channel: 'freeCodeCamp.org',
        duration: 'Playlist',
        type: 'YouTube Course',
        url: 'https://www.youtube.com/@freecodecamp/playlists'
      },
      {
        title: 'Python Beginner Crash Course & Automation Scripts',
        channel: 'YouTube Search · Curated',
        duration: '2h 30m',
        type: 'Full Video',
        url: 'https://www.youtube.com/results?search_query=python+full+course+for+beginners+freecodecamp'
      },
      {
        title: 'Python Web Scraping with BeautifulSoup & Requests',
        channel: 'YouTube Search · Curated',
        duration: '45 mins',
        type: 'Project Tutorial',
        url: 'https://www.youtube.com/results?search_query=python+web+scraping+beautifulsoup+tutorial'
      }
    ],
    freeResources: [
      {
        title: 'freeCodeCamp Scientific Computing with Python',
        provider: 'freeCodeCamp',
        type: 'Free Interactive Course',
        description: 'Browser-based Python projects with a free verified certificate.',
        url: 'https://www.freecodecamp.org/learn'
      },
      {
        title: 'Official Python 3 Documentation & Tutorial',
        provider: 'Python.org',
        type: 'Official Docs',
        description: 'Clear, authoritative language reference and standard library examples.',
        url: 'https://docs.python.org/3/tutorial/'
      },
      {
        title: 'Python Developer Roadmap (Interactive)',
        provider: 'roadmap.sh',
        type: 'Free Roadmap',
        description: 'Visual step-by-step skill map from Python basics to automation & APIs.',
        url: 'https://roadmap.sh/python'
      }
    ],
    modules: [
      {
        id: 'm1',
        title: 'Python Setup, Variables, Lists & Dictionaries',
        duration: '40 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=python+variables+lists+dictionaries+tutorial',
        notes: 'Write clean Python scripts in VS Code and work with structured data.'
      },
      {
        id: 'm2',
        title: 'Working with Files, CSVs & Excel Automation',
        duration: '45 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=python+csv+excel+automation+tutorial',
        notes: 'Clean and transform messy spreadsheets automatically in seconds.'
      },
      {
        id: 'm3',
        title: 'Fetching JSON APIs with Requests',
        duration: '40 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=python+requests+api+tutorial',
        notes: 'Pull live API data and save structured reports for client dashboards.'
      },
      {
        id: 'm4',
        title: 'Parsing Web Pages with BeautifulSoup',
        duration: '45 mins',
        completed: false,
        videoUrl: 'https://www.youtube.com/results?search_query=python+beautifulsoup+beginner+project',
        notes: 'Extract product listings and public tables responsibly into CSV.'
      }
    ],
    defaultProgress: 0
  }
];

export const freeLearningHub = [
  {
    id: 'hub-1',
    title: 'freeCodeCamp.org',
    category: 'Tech & Coding',
    type: 'YouTube + Free Curriculum',
    description: 'Full-length coding, Python, web design, and Figma video courses with zero paywalls.',
    url: 'https://www.youtube.com/@freecodecamp',
    secondaryUrl: 'https://www.freecodecamp.org/learn',
    secondaryLabel: 'Interactive Curriculum',
    icon: '💻'
  },
  {
    id: 'hub-2',
    title: 'Canva Design School',
    category: 'Design',
    type: 'Free Courses + YouTube',
    description: 'Official Canva video playlists and interactive design basics for student creators.',
    url: 'https://www.canva.com/designschool/',
    secondaryUrl: 'https://www.youtube.com/@canva/playlists',
    secondaryLabel: 'YouTube Playlists',
    icon: '🎨'
  },
  {
    id: 'hub-3',
    title: 'Figma Learn & YouTube',
    category: 'UI/UX Design',
    type: 'Official Tutorials',
    description: 'Official step-by-step UI design tutorials, Auto Layout playlists, and free UI kits.',
    url: 'https://www.figma.com/resource-library',
    secondaryUrl: 'https://www.youtube.com/@Figma/playlists',
    secondaryLabel: 'YouTube Playlists',
    icon: '📐'
  },
  {
    id: 'hub-4',
    title: 'HubSpot Academy',
    category: 'Marketing & Growth',
    type: 'Free Certifications',
    description: 'Industry-recognized free certificates in Social Media, Content Marketing & SEO.',
    url: 'https://academy.hubspot.com/',
    secondaryUrl: 'https://www.youtube.com/results?search_query=hubspot+academy+social+media+marketing',
    secondaryLabel: 'Watch Previews',
    icon: '📣'
  },
  {
    id: 'hub-5',
    title: 'Google Skillshop',
    category: 'Digital Skills',
    type: 'Free Google Courses',
    description: 'Free courses on Google Analytics, Ads, and digital marketing fundamentals.',
    url: 'https://skillshop.withgoogle.com/',
    secondaryUrl: 'https://www.youtube.com/results?search_query=google+digital+marketing+free+course',
    secondaryLabel: 'YouTube Guides',
    icon: '🌐'
  },
  {
    id: 'hub-6',
    title: 'Ahrefs & Moz SEO Academy',
    category: 'Writing & SEO',
    type: 'YouTube + Free Guide',
    description: 'Actionable SEO writing tutorials, keyword research playlists, and beginner handbooks.',
    url: 'https://ahrefs.com/academy',
    secondaryUrl: 'https://www.youtube.com/@AhrefsCom/playlists',
    secondaryLabel: 'YouTube Playlists',
    icon: '✍️'
  }
];
