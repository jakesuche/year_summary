# Cybervergent 2025 Wrapped - Customization Guide

## How to Customize Your Year Summary

### 1. Update Organization Data

Edit `src/data/yearData.ts` to customize all the numbers and metrics:

```typescript
export const defaultYearData: YearData = {
  organizationName: "Your Organization Name",
  platformUsage: {
    minutesOnPlatform: "12,450",
    standardsCreated: "8",
    // ... update all values
  },
  // ... more sections
};
```

### 2. Customize Colors

The slides use different color schemes:

- **Intro/Thank You**: Blue gradient (`from-blue-900 via-blue-800 to-cyan-900`)
- **Risk Posture**: Red/Orange gradient (`from-red-50 to-orange-50`)
- **Compliance**: Green gradient (`from-green-50 to-emerald-50`)
- **Audit**: Purple/Pink gradient (`from-purple-50 to-pink-50`)
- **DSPM**: Indigo gradient (`from-indigo-50 to-blue-50`)

Edit the `className` in each slide component in `src/components/YearSummary.tsx` to change colors.

### 3. Add/Remove Slides

In `src/components/YearSummary.tsx`, find the `slides` array:

```typescript
const slides = [
  IntroSlide,
  WelcomeSlide,
  MissionSlide,
  // Add or remove slides here
];
```

### 4. Customize Animations

Each slide uses Framer Motion animations. Common patterns:

```typescript
// Fade in from bottom
initial={{ y: 30, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ delay: 0.5, duration: 0.6 }}

// Scale up
initial={{ scale: 0 }}
animate={{ scale: 1 }}
transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}

// Slide from right
initial={{ x: 100, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
```

### 5. Change Slide Order

Reorder the slides in the `slides` array to change the presentation flow.

### 6. Update Text Content

All text content is directly in the slide components. Search for the text you want to change and update it in place.

## Running the Application

```bash
# Make sure you're using Node.js 20+
nvm use 20

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

The application can be deployed to:

- Netlify
- Vercel
- Any static hosting service

Build command: `npm run build`
Output directory: `dist/`

## Tips

1. **Test animations**: Adjust `delay` values to control timing
2. **Mobile responsive**: The max-width is set to 946px and centered
3. **Progress bar**: Automatically updates based on number of slides
4. **Click to advance**: Users can click anywhere on a slide to go to the next one
5. **Keyboard navigation**: Previous/Next buttons appear at the bottom
