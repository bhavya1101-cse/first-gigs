# st. Gigs: Your First ₹500 💸

> Built for **st. Product Hackathon 2026** · **Challenge 02: st. Gigs** · *Turn student skills into real money.*

**Find gigs that match what you can do today, prove it with a 2-minute task instead of a resume, and track every step until you're paid.**

---

## 🎯 The problem

Students have skills (Canva, writing, video, code), but they can't earn their first rupee safely:

| Pain | What happens today |
|---|---|
| "Every gig wants experience" | Beginners with no resume get filtered out before anyone sees their ability |
| "Is this even real?" | Fake internships ask students to pay a *registration fee* or share Aadhaar/bank details |
| "Did they see my application?" | No updates and no idea when (or if) the money will arrive |

Brands have the opposite problem: they want affordable student talent but can't judge beginners who have no resume.

**The core issue is a trust and visibility gap on both sides during a student's first earning experience.**

## 👤 Who it's for

**Priya, 18, first-year student.** She's good at Canva and Instagram captions, has never been paid, has no portfolio, and is afraid of scams.

**Brew & Bloom Café**, a small business that needs 10 captions this week and doesn't have time to read 50 resumes.

## 💡 Our solution

A complete, trusted earning journey from discovering a gig to getting paid.

### Student journey
1. **30-second onboarding**: pick skills and experience level. No resume needed.
2. **Personalised feed**: every gig shows a **match %** and **"why this fits you"**, plus *Starter gigs* (₹300–₹600) for beginners.
3. **Proof over resume**: apply by answering a **2-minute proof task** (for example, "write 2 captions for our new latte").
4. **Honest AI pitch helper**: AI polishes the student's own words and **never invents skills or experience**.
5. **Track until paid**: Applied → Shortlisted → Selected (*payment secured by st.*) → Work submitted → Approved → **Paid**.
6. **Earning as progress**: XP, levels, badges and a **First ₹500** milestone.

### Brand journey
1. **Post a gig**, which goes through an automatic **trust check** first.
2. **Ranked applicants**, sorted by skill fit, each showing their proof task answer.
3. **One pipeline**: shortlist → select → approve work → **release payment**.

## ✨ What makes it different

| Typical job board | st. Gigs |
|---|---|
| Resume and experience required | **Proof task** replaces the resume, so first-timers get a fair shot |
| Anyone can post anything | **Scam check on every gig**: fee requests, upfront payments, Aadhaar/bank/OTP requests get **blocked** |
| "We'll get back to you" | **6-step tracker** with the payment status visible at all times |
| One-off gigs | **XP, levels and the First ₹500 milestone** keep students coming back |
| AI that writes fake resumes | **Honest AI**: rewrites only what the student wrote |

### How the trust check works
1. **Rule layer (instant, always on):** pattern checks for fees, upfront payment, sensitive documents, off-platform contact, unrealistic earning promises and trading/MLM schemes.
2. **AI layer (if an API key is set):** an LLM reviews the posting for subtler red flags.
3. **Result:** `safe` (goes live), `review` (goes live with a flag) or `blocked` (never shown to students).

> Try it: on **Post a gig**, click **"Fill a scam example"** and submit.

### How matching works
Match % is computed in plain JavaScript, so it's instant, explainable and never fails during a demo:
- **75%** skill overlap between the student's skills and the gig's
- **15%** beginner fit (beginner-friendly gig + beginner student)
- **9%** verified brand

Each score comes with readable reasons ("You already know Content Writing", "No experience needed"…).

## 🛠 Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite, Tailwind CSS v4, React Router, Lucide icons |
| Backend | Node.js + Express, JWT auth, bcrypt |
| Database | MongoDB Atlas + Mongoose |
| AI | Google Gemini **or** Groq (Llama 3.3), switchable through an env variable |
| Hosting | Vercel (frontend) + Render (backend) |

## 📁 Project structure

```
client/                      React app
  src/
    pages/Home.jsx           Landing page explaining the product
    pages/student/           Feed, GigDetail (apply), Applications (tracker), Progress (XP)
    pages/employer/          EmployerHome, PostGig (trust check), Applicants (pipeline)
    components/              Header, Footer, GigCard, Timeline, shared UI states
    context/                 Auth + toast notifications
server/                      Express API
  models/                    User, Gig, Application
  routes/                    auth, gigs, applications, ai
  utils/match.js             Skill-match score + reasons
  utils/trust.js             Two-layer scam check
  utils/xp.js                XP, badges, earnings
  utils/seed.js              Demo data (fictional brands)
```

## 🔌 API overview

| Method | Endpoint | Who | What |
|---|---|---|---|
| POST | `/api/auth/register` · `/login` | all | Sign up / log in |
| GET | `/api/gigs` | student | Feed with match score |
| GET | `/api/gigs/:id` | student | Gig + match + my application |
| POST | `/api/gigs` | brand | Post a gig (trust-checked) |
| GET | `/api/gigs/mine` | brand | My gigs + applicant counts |
| POST | `/api/applications` | student | Apply with proof task |
| GET | `/api/applications/mine` | student | My applications |
| GET | `/api/applications/gig/:id` | brand | Ranked applicants |
| PATCH | `/api/applications/:id/status` | both | Move through the pipeline (role-checked) |
| POST | `/api/ai/pitch` | student | Honest pitch polishing |

## 🚀 Run locally

```bash
# 1. Backend
cd server
cp .env.example .env        # Windows: copy .env.example .env
# fill MONGO_URI, JWT_SECRET, GEMINI_API_KEY (or GROQ_API_KEY + AI_PROVIDER=groq)
npm install
npm run dev                 # demo data loads automatically on first run

# 2. Frontend (new terminal)
cd client
cp .env.example .env        # VITE_API_URL=http://localhost:5000
npm install
npm run dev                 # http://localhost:5173
```

Reset demo data at any time with `npm run seed` (in `server/`).

### Demo accounts (password `demo1234`)
| Role | Email |
|---|---|
| Student (Priya) | `student@stgigs.demo` |
| Brand (Brew & Bloom Café) | `cafe@stgigs.demo` |

You can also use the **"Try as a student" / "Try as a brand"** buttons on the home page.

## 🎬 Suggested demo flow (about 3 minutes)
1. **Home** → "Try as a student" → the feed shows gigs ranked by match.
2. Open **"Write 10 Instagram captions"** (99% match) → answer the proof task → **Polish with AI** → **Apply** (+20 XP).
3. Log out → "Try as a brand" → open the captions gig → Priya is in the ranked list → **Shortlist → Select**.
4. Back as the student → **My applications** → "₹500 secured" → submit a work link.
5. As the brand → **Approve → Release ₹500**.
6. As the student → **Progress** → **First ₹500 unlocked** 🎉
7. Bonus: as the brand → **Post a gig** → "Fill a scam example" → **blocked**.

## 🔮 What we'd build next
- **Team gigs**, where 2–3 students split a bigger project
- **UPI payouts** with real escrow through a payment partner
- **Skill-proof portfolio** that collects every approved proof task and gig into a shareable profile
- **Ratings both ways**, so brands and students build reputation
- **Integration into the st. app** alongside st. Events and st. Quest (for example, "earn XP for a quiz streak → unlock gigs")

## 👥 Team
Built by a team of 2 at st. Product Hackathon 2026, ST HQ Madhapur, Hyderabad.

---
*All brands and people in the demo data are fictional.*
