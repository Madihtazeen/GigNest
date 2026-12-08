# GigNest — Student Job Marketplace, Freelance Gigs & Learning Platform

**Learn skills. Find opportunities. Start earning.**

GigNest is a responsive, client-side web application designed around college student life in India. It bridges skill-building and paid work through a **Learn → Earn** workflow: students take bite-sized practical courses backed by curated YouTube tutorials and free resources, earn verifiable skill badges, build a proof-of-work portfolio, and apply to student-friendly part-time jobs and freelance gigs—while employers can post opportunities and review verified student talent in one place.

---

## Key Features

### 1. Student Marketplace & Job Discovery (`#jobs`, `#job/:id`)
- **Smart Search & Multi-Faceted Filtering:** Filter opportunities by keyword, location, category, work type (`Part-time`, `Freelance`), remote mode (`Remote`, `Hybrid`, `On-site`), experience level (`No Experience Needed`, `Beginner Friendly`), and key skills, with sorting by Recommended, Newest, Highest Pay, or Deadline.
- **Skill Gap Analyzer (Learn → Earn Bridge):** Each job detail page compares your verified skill badges against required skills and recommends a matching mini-course if you are missing a skill.
- **4-Step Interactive Application Flow:** Apply with profile review, pitch templates, portfolio links, and resume preview—with instant application tracking and celebratory feedback.
- **Save & Bookmark Gigs:** Save favorite opportunities persistently in `localStorage`.

### 2. Practical Student Academy & Course Details (`#learn`, `#course/:id`)
- **8 Practical Skill Courses:** Covers *Canva for Beginners*, *Freelancing 101*, *Build Your First Student Portfolio*, *Social Media Marketing & Growth*, *Short-Form Video Editing (CapCut & Premiere)*, *Content Writing & SEO Essentials*, *Figma UI/UX Design Essentials*, and *Python & Web Automation Basics*.
- **Clean Course Cards → Dedicated Course Details Page:** Clicking **All Videos & Lessons →** on any course card opens `#course/:id` with:
  - Interactive lesson switcher and YouTube tutorial launcher
  - Full module syllabus with per-lesson notes and live progress checkboxes
  - Curated **Free YouTube Videos & Playlists**
  - **Other Free Learning Resources & Guides** (Canva Design School, Figma Resource Library, HubSpot Academy, Google Skillshop, Moz SEO Guide, Ahrefs Academy, freeCodeCamp, Python.org, roadmap.sh)
  - Course completion badge unlock (`Canva ✓`, `Figma ✓`, `Python Basics ✓`, etc.)
- **Curated Free Learning Hub:** Direct access to free YouTube channels, playlists, and certification portals on `#learn`.

### 3. Authentication & Dual-Role Experience (Student & Employer)
- **Login, Sign Up & Sign Out:** Full modal authentication (`openAuthModal`) accessible from the navbar profile menu, signed-out header buttons, mobile drawer, and `#profile`, with validation, password visibility toggle, and 1-click demo accounts:
  - **Student Demo:** `priya.sharma@du.ac.in` / `password123`
  - **Employer Demo:** `rohan@zomatolive.in` / `password123`
- **Role Switcher:** Switch seamlessly between **🎓 Student** and **💼 Employer** modes in the top bar (desktop) or mobile drawer.
- **Employer Portal (`#employer`):** Post new student gigs with a live card preview modal (`openPostJobModal`), inspect verified student badges and pitches, and shortlist, hire, or archive applicants.

### 4. Student Workspace (`#dashboard`, `#applications`, `#my-work`, `#earnings`, `#messages`, `#profile`)
- **Dashboard:** Earnings snapshot, application pipeline counts, active deadlines, recommended jobs, and learning progress.
- **Applications Tracker:** Filterable tabs (`All`, `Under Review`, `Shortlisted`, `Accepted`, `Archived`).
- **Active Work & Deliverables:** Interactive milestone checklists and deliverable link submission modal.
- **SafePay Earnings:** Lifetime, available, and escrow balances, transaction history, and simulated UPI/bank withdrawal modal.
- **Messages:** Two-pane student–employer chat with quick portfolio link sharing and mobile back-navigation.
- **Student Profile & Portfolio:** Editable profile details, verified skill badges, custom portfolio projects, and employer reviews.

### 5. Mobile-First Portability
- Single-row responsive navbar (`#app-header`) with collapsible tablet/mobile drawer (`#mobile-nav-drawer`) for viewports `<= 1024px`.
- Fixed mobile bottom navigation bar (`#app-bottom-nav`) with `safe-area-inset-bottom` support on devices `<= 768px`.
- Adaptive single-column grids, full-screen mobile filter drawer with close control, responsive chat navigation, and mobile-optimized modals down to `320px` screens.

---

## Tech Stack

- **Frontend:** Vanilla JavaScript (ES Modules), HTML5, CSS3 (Custom Properties, Grid, Flexbox)
- **Bundler / Dev Server:** [Vite](https://vitejs.dev/) (`^5.4.2`)
- **Typography:** `Plus Jakarta Sans` (Google Fonts)
- **Routing & State:** Custom hash-based SPA router (`src/js/router.js`) + reactive `localStorage`-persisted state store (`src/js/state.js`)

---

## Project Structure

```text
GigNest/
├── index.html                      # App shell, Google Fonts, header/main/footer/bottom-nav roots
├── package.json                    # Scripts (dev, build, preview) and Vite dependency
├── vite.config.js                  # Vite dev server configuration (port 5173, host enabled)
├── LICENSE                         # MIT License
└── src/
    ├── main.js                     # Application entry point & CSS imports
    ├── css/
    │   ├── variables.css           # Design tokens (Warm White, Lavender, Deep Purple, Nude)
    │   ├── base.css                # Resets, typography scale, ambient shapes, containers
    │   ├── components.css          # Navbar, auth dropdown, cards, badges, modals, toasts, footer
    │   ├── animations.css          # Keyframe transitions and fade/scale effects
    │   └── responsive.css          # Tablet, mobile, and small-phone breakpoints
    ├── data/
    │   ├── mockCourses.js          # Courses, modules, YouTube playlists, and free resources
    │   ├── mockJobs.js             # Student job listings and discipline categories
    │   └── mockData.js             # Initial student profile, applications, work, earnings, messages
    └── js/
        ├── router.js               # Hash SPA router (#home, #jobs, #learn, #course/:id, etc.)
        ├── state.js                # Reactive state management + auth + localStorage persistence
        ├── components/
        │   ├── applyModal.js       # 4-step job application modal
        │   ├── authModal.js        # Login & Sign Up modal with validation and demo accounts
        │   ├── courseCard.js       # Compact course card linking to Course Details
        │   ├── courseModal.js      # Course modal viewer
        │   ├── jobCard.js          # Reusable job listing card with save & skill matching
        │   ├── navbar.js           # Single-row desktop navbar, account dropdown, drawer & bottom nav
        │   ├── postJobModal.js     # Employer job creation modal with live card preview
        │   └── toast.js            # Toast notification system
        └── views/
            ├── applicationsView.js # Application status tabs and cards
            ├── courseDetailView.js # Dedicated course syllabus, YouTube links & free resources page
            ├── dashboardView.js    # Student overview dashboard
            ├── earningsView.js     # SafePay balance, transactions & withdrawal modal
            ├── employerView.js     # Employer hiring & candidate review hub
            ├── homeView.js         # Hero search, categories, featured jobs, Learn -> Earn & paths
            ├── jobDetailView.js    # Full job description + Skill Gap Analyzer
            ├── jobsView.js         # Two-column job marketplace & mobile filter drawer
            ├── learnView.js        # Course catalog + Curated Free Learning Hub
            ├── messagesView.js     # Student-employer messaging interface
            ├── profileView.js      # Student portfolio, badges, edit profile & sign out
            └── workView.js         # Active contracts, milestones & deliverable submission
```

---

## Routes

| Hash Route | View | Description |
| :--- | :--- | :--- |
| `#home` | Landing Page | Hero search, quick filters, categories, featured jobs, Learn → Earn & path finder |
| `#jobs` | Job Marketplace | Searchable, filterable, sortable student job & freelance gig board |
| `#job/:id` | Job Details | Role breakdown, Skill Gap Analyzer, and application trigger |
| `#learn` | Learn & Skills | Course catalog with category filters and Curated Free Learning Hub |
| `#course/:id` | Course Details | Full syllabus, lesson tracker, YouTube playlists, and free resources |
| `#dashboard` | Student Dashboard | Earnings snapshot, pipeline counts, active tasks, and learning progress |
| `#applications` | My Applications | Application tracker filtered by status |
| `#my-work` | Active Work | Project milestone checklist and deliverable submission |
| `#earnings` | Earnings | SafePay balance, payout history, and UPI/bank withdrawal simulation |
| `#messages` | Messages | Employer–student chat conversations |
| `#profile` | Student Profile | Verified badges, portfolio projects, reviews, and sign out |
| `#employer` | Employer Portal | Candidate review actions and active job postings |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Madihtazeen/GigNest.git
   cd GigNest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173/** in your browser (or use the network URL printed by Vite to test on a mobile device on the same Wi-Fi).

4. **Build for production**
   ```bash
   npm run build
   ```
   Outputs optimized static assets into `dist/`. To preview the production build locally:
   ```bash
   npm run preview
   ```

---

## License

This project is licensed under the [MIT License](LICENSE) — Copyright (c) 2026 **Madihatazeen**.

---

Made with 💜 by **Madiha**.
