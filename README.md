# Smart Attachment Log System (SALS)

**Developed by Panashe Chivhanga**

A comprehensive platform for students, supervisors, and lecturers to manage industrial attachment logs, evaluations, and reports seamlessly.

---

## Problem It Solves

Students on industrial attachment struggle with:
- Logging daily/weekly work activities consistently
- Submitting reports manually
- Getting supervisor evaluations in real time
- Getting feedback from academic supervisors on time

---

## Features

### User Roles
- **Student**: Logs work, uploads files, gets feedback
- **Company Supervisor**: Reviews entries, submits reports
- **Lecturer**: Monitors progress, gives feedback, exports reports

### Student Dashboard
- Log daily/weekly tasks
- Upload screenshots/documents
- View supervisor feedback
- Progress tracking with visual indicators
- Submission deadline alerts

### Supervisor Panel
- View all student logs
- Approve/reject entries with one click
- Submit mid-term/final evaluations
- Student overview and quick actions

### Lecturer Panel
- Track multiple students at once
- View progress with status indicators (on-track, needs-attention, at-risk)
- Export reports for grading
- Analytics overview

---

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Routing**: React Router v6
- **State Management**: TanStack Query
- **Build Tool**: Vite
- **Fonts**: DM Sans (body) + Fraunces (headings)

---

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd sals

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

---

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard-specific components
│   │   ├── StatsCard.tsx
│   │   └── LogEntryCard.tsx
│   ├── layout/          # Layout components
│   │   └── DashboardLayout.tsx
│   └── ui/              # Reusable UI components (shadcn)
├── pages/
│   ├── Index.tsx        # Landing page
│   ├── student/         # Student portal pages
│   ├── supervisor/      # Supervisor portal pages
│   └── lecturer/        # Lecturer portal pages
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── index.css            # Global styles & design system
```

---

## Design System

The app uses a custom design system with:

- **Primary Color**: Teal (#0891b2)
- **Accent Color**: Emerald (#059669)
- **Typography**: DM Sans for body, Fraunces for headings
- **Animations**: Smooth transitions and hover effects
- **Components**: Custom variants for buttons, cards, badges

---

## Backend Integration

This is a frontend application. For full functionality, connect to a backend service:

- **Lovable Cloud (Recommended)**: Enable built-in backend with database, auth, and storage
- **Supabase**: Connect to PostgreSQL database with real-time capabilities

---

## Roadmap / Future Enhancements

- [ ] User authentication (email/password)
- [ ] File upload to cloud storage
- [ ] Email/WhatsApp notifications
- [ ] PDF report generation
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Offline mode with sync

---

## Why It's Innovative

- Targets a real pain point in Zimbabwean/Tertiary education systems
- Saves time for students & lecturers
- Easy to demo live
- Portfolio-ready with a clean UI
- Possible SaaS startup potential for colleges

---

## License

MIT License - feel free to use and modify for your projects.

---

## Contact

**Panashe Chivhanga**  
Developer & Designer

---

© 2025 Smart Attachment Log System (SALS)
