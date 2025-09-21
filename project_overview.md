# Project Overview: Dana-Ink.com Website

## 🎯 Project Goal
Development of a professional tattoo studio website in dark theme for Dana
## 🌍 Language Requirements
All website content must be in German - Dana Ink is a German tattoo business targeting German customers.

## 🛠️ Tech Stack
- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS (Dark Theme)
- **Routing:** React Router v6
- **Forms:** React Hook Form
- **HTTP Client:** Axios
- **Date Handling:** date-fns
- **Icons:** Lucide React
- **Backend:** Webhook integration for make.com no-code automation tool [Webhook address `https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6`]
- **Backend:** Airtable API for read only rights to showcase appointments on calendar
- **Deployment:** GitHub → Netlify (automatic deployment)
- **Domain:** dana-ink.com
- **Database:** AirTable (Customer Management for Dana)

## 📁 Project Structure
```
website-dana/
├── src/
│   ├── components/
│   │   ├── booking/     # Calendar, BookingModal
│   │   ├── common/      # Card, Button
│   │   ├── home/        # Hero, About, Gallery, etc.
│   │   └── layout/      # Header, Footer
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── BookingPage.jsx
│   ├── styles/
│   │   └── globals.css  # Tailwind imports
│   ├── utils/
│   │   └── api.js       # API helpers
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
├── tailwind.config.js
└── index.html
```

## 📋 Current Focus: Website Development
**Homepage:**
- Hero section with Dana's profile
- Gallery preview of her work
- CTAs leading to appointment booking

**Appointment Calendar Page:**
- Custom calendar interface
- Booking on clicking date for reservation (Name, Email, Tattoo description, Body part, Size - clickable selection, Image upload)
- Direct AirTable integration

## 🗓️ Development Roadmap
1. **Phase 1:** Website + Calendar
2. **Phase 2:** Airtable Integration in calendar
2. **Phase 3:** Price Calculator (separate Git branch → Integration)
3. **Phase 4:** Advanced Automations with make.com backend (will be created independently by Tom Symantzyk)

## 📊 AirTable Setup
- Customer management for Dana
- Appointment management
- Inquiry pipeline
- Image/document storage

## 🎯 Success Metrics
- Functioning appointment bookings
- AirTable data flow
- Dana's usability feedback