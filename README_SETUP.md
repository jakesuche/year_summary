# Year in Review - Animated Summary

An animated year summary inspired by LinkedIn's Year in Review, built with Astro, React, TailwindCSS, and Framer Motion.

## Features

- 🎨 Beautiful animated slides with smooth transitions
- 📊 Progress bar showing current position
- 🎭 Multiple themed slides (Intro, Join Year, Year Rewind, Stats)
- 📱 Mobile-first responsive design
- ⚡ Smooth animations using Framer Motion

## Prerequisites

**Important:** This project requires Node.js >= 18.20.8

Your current Node.js version (v18.17.0) is not supported. Please upgrade Node.js:

### Option 1: Using nvm (Recommended)

```bash
# Install nvm if you haven't already
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install and use Node.js 20
nvm install 20
nvm use 20
```

### Option 2: Download from nodejs.org

Download Node.js 20 LTS from https://nodejs.org/

## Installation

Once you have Node.js >= 18.20.8:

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

## Customization

Edit `src/components/YearSummary.tsx` to customize:

- Profile image URLs
- Year joined (currently 2018)
- Stats (currently 257 days)
- User name (currently "Chidiebere Uchechukwu")
- Colors and animations
- Add more slides

## Project Structure

```
src/
├── components/
│   └── YearSummary.tsx    # Main animated component
├── pages/
│   └── index.astro        # Entry point
└── ...
```

## Technologies

- **Astro** - Web framework
- **React** - UI components
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **TypeScript** - Type safety
