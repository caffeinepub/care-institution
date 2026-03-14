# CARE Institution – AI-Powered Competitive Exam Platform

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full student-facing mobile-first web app
- Subject hierarchy browser: Subject → Chapter → Subchapter → Topic → Subtopic
- Subjects: General Intelligence, English, Arithmetic & Quantitative Aptitude, General Knowledge, Current Affairs, Computer Knowledge, Static GK
- Target exams: SSC, Railway, Banking, WBCS
- Per-subtopic learning resources: Mind Map, Slide Deck, PDF Notes, Audio Lecture, Video Lecture, Mock Test
- Mock test system with 4 levels: Subtopic Test, Topic Test, Chapter Mock Test, Full Length Test
- Micro-payment model: ₹1–₹5 per resource; UPI deep links for Google Pay, PhonePe, Paytm
- Student registration (name + mobile number only)
- Language selector: English, Bengali, Hindi (content language; chapter/topic names stay in English)
- Student dashboard: tests attempted, scores, weak areas, performance history
- Admin panel: content management, pricing control, AI generation queue, social media automation, student analytics
- Social media automation view: auto-generated daily questions in 3 languages for FB/IG/Telegram/WhatsApp/X
- YouTube video search simulation per subtopic
- Role-based access: student vs admin

### Modify
N/A – new project

### Remove
N/A – new project

## Implementation Plan
1. Select components: authorization, blob-storage, http-outcalls
2. Generate Motoko backend:
   - User profiles with role (student/admin), name, mobile, language preference
   - Subject/Chapter/Subchapter/Topic/Subtopic data model with hierarchical IDs
   - Resource catalog per subtopic (mindmap, slides, pdf, audio, video, mocktest) with price and locked/unlocked state
   - Purchase records per user per resource
   - Mock test questions and attempt records (score, date)
   - Daily social media post generation queue
   - Admin pricing and content CRUD
3. Build frontend:
   - Auth screens: Register (name + mobile), Login (mobile), language selector onboarding
   - Home screen: exam selector (SSC/Railway/Banking/WBCS), featured content, daily question card
   - Subject list → Chapter list → Subchapter → Topic → Subtopic drill-down
   - Subtopic resource page with 6 resource cards (locked/unlocked, Buy Now button)
   - UPI payment modal with Google Pay / PhonePe / Paytm deep link buttons
   - Mock test interface: timed MCQ questions, result screen with score and explanations
   - Student dashboard: performance charts, weak areas, purchase history
   - Admin panel: tabbed dashboard (Content, Pricing, AI Generation, Social Media, Analytics)
   - Mobile-first layout, bottom navigation, clean design suitable for rural smartphone users
