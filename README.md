# Dana Ink - Professional Tattoo Studio Website

A modern, responsive website for Dana's tattoo studio built with React, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment to Netlify

### Method 1: GitHub Integration (Recommended)
1. Push this code to a GitHub repository
2. Log in to Netlify
3. Click "New site from Git"
4. Connect your GitHub account and select the repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click "Deploy site"
7. Netlify will automatically deploy on every push to main branch

### Method 2: Manual Deploy
```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

## 🔧 Environment Variables

Create a `.env` file in the root directory:
```env
VITE_WEBHOOK_URL=https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6
VITE_AIRTABLE_API_KEY=your_api_key_here
VITE_AIRTABLE_BASE_ID=your_base_id_here
VITE_AIRTABLE_TABLE_NAME=Appointments
```

**Important:** Add these same environment variables in Netlify:
1. Go to Site settings → Environment variables
2. Add each variable with its value
3. Redeploy the site

## 🏗️ Project Structure

```
src/
├── components/
│   ├── booking/     # Calendar and booking modal
│   ├── common/      # Reusable components
│   ├── home/        # Homepage sections
│   └── layout/      # Header and footer
├── pages/           # Page components
├── styles/          # Global styles
├── utils/           # API utilities
└── App.jsx          # Main app component
```

## 🎨 Features

- **Dark Theme:** Professional dark design with gold accents
- **Card-Based Layout:** All sections in rounded card containers
- **Booking System:** Interactive calendar with appointment form
- **Responsive Design:** Mobile-first approach
- **German Language:** All content in German
- **Webhook Integration:** Forms submit to make.com webhook
- **AirTable Ready:** Prepared for AirTable integration

## 📝 Next Steps

1. **Add real content:** Replace placeholder text and images
2. **Configure AirTable:** Add API credentials for calendar integration
3. **Set up domain:** Configure dana-ink.com in Netlify
4. **SSL Certificate:** Netlify provides free SSL
5. **Add Instagram feed:** Integrate real Instagram API
6. **Price calculator:** Develop and integrate pricing tool

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **date-fns** - Date utilities
- **Lucide React** - Icons

## 📄 License

© 2024 Dana Ink. All rights reserved.
