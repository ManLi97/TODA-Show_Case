# DEVELOPMENT BRIEF: Dana-Ink.com Professional Tattoo Studio Website


## CRITICAL REQUIREMENTS:
- **ALL CONTENT MUST BE IN GERMAN** - This is a German tattoo business
- **Card-based Design** - No fullwidth sections, everything in rounded card containers
- **AirTable Integration** - Appointment form must connect to AirTable API
- **Mobile-first responsive design**

## DESIGN STYLE REFERENCE:
Use the attached screenshots as design inspiration - clean, professional, card-based layout with:
- Rounded corners on all major sections
- Clean typography
- Subtle shadows/elevation
- Dark theme Website

## WEBSITE STRUCTURE & FUNCTIONALITY:

### 1. HEADER
- Large logo left: "DANA INK" (stylized)
- Clean navigation: "Startseite | Galerie
- CTA button right (beige/gold): "Jetzt Termin buchen" → links to booking page

### 2. HERO SECTION (Card-style, not fullwidth)
- Background: Professional photo of Dana tattooing (placeholder for now)
- Text overlay bottom-left:
  - Main headline: "Dein Tattoo von Dana - Genauso wie Du es dir vorstellst"
  - Three keywords below: "Nachsorge. Hygiene. Professionalität."
- Rounded corners, contained within viewport margins

### 3. ABOUT SECTION: "Mit Dana"
- Large section headline: "Dein Partner für individuelle Tattoo-Kunst"
- Two-column layout:
  - Left: About Dana text (placeholder German content)
  - Right: Professional portrait of Dana (placeholder)
- CTA button: "Jetzt Termin buchen"

### 4. GALLERY PREVIEW
- Grid layout
- High-quality tattoo images (placeholders)
- "Alle Tattoos ansehen" button

### 5. SOCIAL PROOF: INSTAGRAM PLACEHOLDER
- Section title: "Dana auf Instagram"
- Instagram feed placeholder (4-6 images in grid)
- Note: "Instagram integration to be added later", create a replicate of Instagram feed display

### 6. LOGO SLIDESHOW/CAROUSEL
- Title: "Partner Studios & Kollaborationen"
- Horizontal scrolling logos of tattoo studios (use placeholder logos)
- Infinite scroll animation

### 7. TESTIMONIALS
- Navigation arrows
- 3-4 sample German testimonials (placeholders)
- Clean professional Testimonial Section

### 8. PRICE CALCULATOR PLACEHOLDER
- Large section with placeholder content
- Title: "Preiskalkulator - Was kostet mein Tattoo?"
- Note: "This section will be hidden initially, calculator to be integrated later"

### 9. FOOTER (Card-style)
- Background color: Professional dark theme
- Contact information
- Social links placeholders
- Legal links: "Datenschutz | Impressum"

## SUBPAGE: APPOINTMENT BOOKING

### Booking Calendar Page (/termin-buchen)
Create separate page with:
- Clean calendar interface
- When clicking on a date for booking pop-up modal with fields:
  - Name* (text)
  - E-Mail* (email)
  - Telefon* (tel)
  - Tattoo-Beschreibung* (textarea)
  - Referenzbild hochladen* (file upload)
  - Gewünschte Körperstelle* (select)
  - Ungefähre Größe* (radio: Klein/Mittel/Groß)
- AirTable API integration for form submission
- Form validation and success/error states

## TECHNICAL REQUIREMENTS:

### Tech Stack:
- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS (Dark Theme, Card-based design)
- **Routing:** React Router v6
- **Form Management:** React Hook Form
- **HTTP Client:** Axios
- **Date Handling:** date-fns (with German locale)
- **Icons:** Lucide React
- **Deployment:** GitHub → Netlify (automatic deployment)

### Performance & SEO:
- Semantic HTML structure
- Alt tags for all images
- Meta tags for German SEO
- Loading states for form submissions
- Error handling for API calls

## CONTENT PLACEHOLDERS (All in German):
- Dana's bio and experience
- Sample tattoo descriptions
- Customer testimonials
- Contact information
- Studio location/hours

## NEXT STEPS AFTER BASIC STRUCTURE:
1. Replace all placeholder content with Dana's real content
2. Integrate price calculator (separate development)
3. Add AirTable API functionality
4. Set up Instagram feed integration
5. Implement email notifications for bookings

## PROJECT FILE STRUCTURE:
```
website-dana/
├── src/
│   ├── components/
│   │   ├── booking/
│   │   │   ├── Calendar.jsx        # Interactive calendar component
│   │   │   └── BookingModal.jsx    # Booking form modal
│   │   ├── common/
│   │   │   ├── Card.jsx           # Reusable card component
│   │   │   └── Button.jsx         # Reusable button component
│   │   ├── home/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── GallerySection.jsx
│   │   │   ├── InstagramSection.jsx
│   │   │   ├── PartnersSection.jsx
│   │   │   ├── TestimonialsSection.jsx
│   │   │   └── PriceCalculatorSection.jsx
│   │   └── layout/
│   │       ├── Header.jsx         # Navigation header
│   │       └── Footer.jsx         # Footer with contact info
│   ├── pages/
│   │   ├── HomePage.jsx          # Main landing page
│   │   └── BookingPage.jsx       # Appointment booking page
│   ├── styles/
│   │   └── globals.css           # Global styles and Tailwind imports
│   ├── utils/
│   │   └── api.js                # API helpers for webhook/AirTable
│   ├── App.jsx                   # Main app component with routing
│   └── main.jsx                  # Entry point
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
└── postcss.config.js            # PostCSS configuration
```

## SUCCESS CRITERIA:
- Responsive design works on all devices
- Appointment form successfully sends data to make.com Webhook
- Appointment calendar successfully displays Airtable data
- Personal Brand appearance that builds trust
- Clear conversion path from homepage to booking