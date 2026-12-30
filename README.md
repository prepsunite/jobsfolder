# 🎯 MockFolder (PrepUnite)

> The operating system for placement preparation — Official past campus placement OA papers, solved memory questions, and interview transcripts.
> Live at **[mockfolder.com](https://mockfolder.com)**

PrepUnite aggregates, organizes, verifies, and personalizes placement preparation into one platform. Students can prepare for upcoming campus recruitment drives by accessing real past papers with solved solutions for TCS, Accenture, Infosys, Amazon, Cognizant, Wipro, and 50+ top tech recruiters.

---

## 🏗️ Architecture & Tech Stack

```
PrepUnite/
├── frontend/          # React 19 + Vite + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/    # Reusable UI components & modals
│   │   ├── constants/     # Centralized data constants (homeData, pricingData)
│   │   ├── contexts/      # AuthContext (Supabase Auth & Roles), ThemeContext
│   │   ├── layouts/       # RootLayout, Navbar, Footer
│   │   ├── pages/         # Feature pages & Admin dashboards
│   │   ├── services/      # Supabase data services & RPC callers
│   │   └── utils/         # questionParser, treeUtils
├── api/               # Vercel Serverless Functions (Node.js)
│   ├── campus-exams.js               # Campus exam blueprints & attempt endpoints
│   ├── create-order.js               # Razorpay order generation with strict validation
│   ├── execute-code.js               # Code execution proxy for coding assessments
│   ├── get-papers.js                 # JWT-validated server-side paper delivery
│   ├── leetcode-sync.js              # LeetCode profile & problem sync handler
│   ├── og-preview.js                 # Dynamic Open Graph preview metadata
│   ├── toggle-like.js                # Community post/experience like toggle
│   ├── track-usage.js                # Usage & analytics event tracking
│   ├── upload-support-attachment.js  # Support ticket attachment upload handler
│   ├── verify-payment.js             # Server-side HMAC SHA-256 signature verification & Supabase access grant
│   ├── webhook.js                    # Razorpay payment webhook handler
│   └── _*.js                         # Shared helpers (_essayPrompts, _examPooling, _examSecurity)
├── database/          # SQL migrations & RLS policies
├── docker/            # Containerization & local service configs
├── docs/              # Architecture diagrams & API documentation
└── scripts/           # Maintenance, sync, and verification scripts
```

### Technology Matrix

| Layer | Technology | Details |
|-------|-----------|---------|
| **Frontend** | React 19, TypeScript, Vite | Fast client-side rendering with Tailwind CSS & TanStack Query |
| **Backend & API** | Vercel Serverless Functions | Secure Node.js serverless handlers (`/api/`) |
| **Database & Auth** | Supabase (PostgreSQL) | Managed PostgreSQL with Row-Level Security (RLS) & Auth |
| **Access Control** | Supabase RPC Functions | Zero unpaid content leakage via server-side redaction RPCs |
| **Payments** | Razorpay Gateway | UPI, Netbanking, Cards with HMAC SHA-256 verification |
| **Security** | Row Level Security (RLS) | Granular database policies for user ownership & admin moderation |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** or **pnpm**
- **Supabase Project** (Database & Auth)
- **Razorpay Account** (Key ID & Secret for payments)

### Environment Variables

Create `.env` inside `frontend/`:
```env
VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_RAZORPAY_KEY_ID=rzp_live_your_key_id
```

Configure in Vercel / Environment for `/api/`:
```env
RAZORPAY_KEY_ID=rzp_live_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
SUPABASE_URL=https://your-supabase-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Running Locally

```bash
# Navigate to frontend and install dependencies
cd frontend
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run Oxlint checks
npm run lint

# Preview the production build locally
npm run preview
```

### Verification & Testing

Run targeted verification scripts from the repository root using `tsx`, or run the frontend build and linter:

```bash
# Run an automated verification script
npx tsx scripts/test_exam_lifecycle_end_to_end.mjs

# Type-check, build, and lint the frontend from repo root
npm --prefix frontend run build
npx --prefix frontend oxlint --quiet
```

### Database & Local Services

- **SQL Migrations & RLS**: Schema definitions, Row-Level Security policies, and Supabase RPC functions live in `database/`.
- **Docker**: Local service definitions are configured in `docker/docker-compose.yml`.

---

## 📚 Documentation

Additional technical and compliance documentation is available in `docs/`:

- [Architecture Overview](docs/ARCHITECTURE.md) & [Access Control Architecture](docs/architecture_access_control.md)
- [API Reference](docs/API.md)
- [DPDP Internal Policy](docs/DPDP_Internal_Policy.md), [RoPA](docs/DPDP_RoPA.md), [Breach SOP](docs/DPDP_Breach_SOP.md), and [Vendor DPA Register](docs/DPDP_Vendor_DPA_Register.md)

---

## 📄 License

This project is proprietary. All rights reserved.
