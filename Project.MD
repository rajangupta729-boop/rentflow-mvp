📘 PRODUCT REQUIREMENTS DOCUMENT (PRD)
Real Estate Rental Collection App (Version 1.0)

Owner: Rajan (Founder – Real Estate & Construction, Duliajan, Assam)
Platform: Mobile App (iOS + Android) + Admin Web Dashboard
Build Preference: No-code/low-code OR Codex + Supabase/Firebase + Razorpay/Stripe

1. PRODUCT OVERVIEW

A mobile and web-based platform for property owners, managers, and tenants to manage rental collection, property listings, maintenance, and communication.
Primary purpose: Automate rent collection, prevent payment delays, track rental income, and manage tenants at scale.

2. GOAL & SUCCESS METRICS
Primary Goal

Create a simple, reliable, automated rent collection system for residential & commercial properties.

Success Metrics
Metric	Target
Monthly rent collection success rate	≥95%
Payment reminders automation	100%
Tenant onboarding time	<2 minutes
Payment disputes	<1%
Owner satisfaction	>90%
App load time	<2 sec
3. USER PERSONAS
1. Property Owner (You & others)

Wants monthly rent on time

Needs payment history and outstanding dues

Wants digital receipts

Wants rental analytics

2. Tenants

Want easy rent payment

Need reminders

Need rent receipt instantly

Want maintenance request tracker

3. Property Manager

Onboards tenants

Tracks payments across 100+ units

Manages complaints and repairs

4. CORE FEATURES (MVP)
A. Rent Collection

Online payments (UPI, Debit Card, Net Banking, Wallets)

Auto-reminders (SMS + WhatsApp + In-app push)

Auto-invoice generation

Auto rent receipt after payment

Late fee auto-calculation

Partial payments allowed (on/off toggle)

B. Tenant Management

Add tenant

Assign flat/shop

Upload agreement + KYC (Aadhaar/PAN)

Move-in / Move-out status

Rent amount + due date + deposit

Renewal reminders

C. Property Management

Add properties (residential, commercial, land)

Add units under each property

Track occupancy

Maintenance request workflow

D. Maintenance Tickets

Tenant raises complaint → owner/manager receives

Priority tagging

Upload photos

Status: Open → In-progress → Resolved

Repair cost tracking

E. Owner Dashboard (Web + App)

Monthly rental income report

Outstanding dues

Per-building rent chart

Download reports (PDF/Excel)

Payment timeline & history

F. Notifications & Messaging

WhatsApp + SMS rent reminders

Payment confirmation messages

Maintenance updates

Broadcast messages to all tenants

5. VERSION 2.0 (Future Expansion)

(You will need this for scaling to Dubai)

Tenant contract generation (auto-template)

Credit score check (India + UAE)

Marketplace: plumbers, electricians, cleaners

AI-based rent prediction

Vacancy prediction

GST invoice support for commercial properties

Multi-language (Assamese, Hindi, English, Arabic)

6. SYSTEM ARCHITECTURE (Developer-Level)
Frontend

Flutter/React Native for mobile

React.js for admin dashboard

Backend

Supabase / Firebase for auth, database, storage

REST APIs

Push notifications (Firebase Cloud Messaging)

Payments

Razorpay (India) – UPI + Cards + Netbanking

Stripe (Global + Dubai future integration)

Storage

Tenant agreements

KYC documents

Property photos

Payment receipts

7. DATABASE STRUCTURE (Simplified ERD)
Tables

Users (owner, tenant, manager)

Properties

Units

Tenants

Agreements

Payments

Maintenance Tickets

Notifications

Key relationships

1 property → many units

1 unit → 1 tenant

1 tenant → many payments

1 unit → many maintenance tickets

8. USER FLOWS
Tenant Pay Flow

Open app → Select Property → Click “Pay Rent” → Choose UPI/Card → Payment → Auto-receipt SMS/WhatsApp.

Owner Dashboard Flow

Login → View income summary → Outstanding dues → Detailed breakdown → Download report.

Tenant Onboarding Flow

Owner adds tenant → Uploads KYC → Assign flat → Sets monthly rent → Tenant receives login link.

9. NON-FUNCTIONAL REQUIREMENTS
Requirement	Target
Security	AES-256 encryption
Uptime	99%
Load capacity	10,000 tenants
Response time	< 300ms
Compliance	India UPI, RBI guidelines
10. RISKS & MITIGATION
Risk	Mitigation
Payment failures	Retry + fallback gateway
Users ignoring reminders	WhatsApp + SMS dual-channel
Disputes on rent	Digital ledger + timestamped receipts
Internet issues	Offline mode for receipts + syncing
11. ANALYTICS

Monthly rent collection graph

Tenant default rate

Property-wise cashflow

Average maintenance turnaround time

Yearly rental revenue

12. TIMELINE (MVP)
Phase	Duration
Design (UI/UX)	1 week
Backend setup	1 week
App development	2 weeks
Testing + QA	1 week
Deployment	2–3 days

Total: 4–5 weeks (with Codex + low-code = 2–3 weeks)

13. WHAT I NEED FROM YOU (to refine PRD)

Tell me:

Residential units count?

Commercial units count?

Do you want invoice with GST?

Should tenants pay deposits via app?

Should you allow recurring auto-debit for rent?