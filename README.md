# AI Face Swap - Next.js Frontend

A modern, responsive frontend for an AI-powered face swapping platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern UI/UX** - Clean, professional design with smooth animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Built with Next.js 15 and optimized for speed
- 🎯 **Interactive Components** - File upload, FAQ accordion, and smooth transitions
- 🎨 **AI Tools Showcase** - Multiple AI-powered creative tools
- 💬 **Testimonials** - User reviews and statistics
- ❓ **FAQ Section** - Expandable frequently asked questions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (SVG)
- **Fonts**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ai-face-swap
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── HeroSection.tsx  # Main hero with face swap interface
│   ├── FeaturesSection.tsx # AI tools features
│   ├── AdditionalToolsSection.tsx # Additional AI tools
│   ├── TestimonialsSection.tsx # User testimonials & stats
│   ├── FAQSection.tsx   # FAQ accordion
│   └── Footer.tsx       # Footer with links
└── lib/                 # Utility functions (future)
```

## Components Overview

### Header

- Responsive navigation with mobile menu
- Logo and brand identity
- Sign in and Try Free buttons

### Hero Section

- Main value proposition
- Interactive face swap interface
- File upload areas for source and target images
- Call-to-action buttons

### Features Section

- Core AI tools showcase
- Face Swapper, Compositor, Face Morpher, Batch Swap
- Hover animations and visual feedback

### Additional Tools Section

- Extended AI tools catalog
- GIF Face Swap, Background Remover, etc.
- Grid layout with tool cards

### Testimonials Section

- User reviews with avatars
- Key statistics (500K+ users, 4.9 rating, 2M+ swaps)
- Star ratings and user profiles

### FAQ Section

- Expandable accordion interface
- Common questions and answers
- Smooth animations

### Footer

- Company information and branding
- Navigation links (Product, Company, Support)
- Social media links
- Legal links and copyright

## Customization

### Colors

The color scheme can be customized in `tailwind.config.js`:

- Primary: Blue gradient
- Purple: Accent color
- Custom gradients and animations

### Content

- Update testimonials in `TestimonialsSection.tsx`
- Modify FAQ content in `FAQSection.tsx`
- Change feature descriptions in respective components

### Styling

- Global styles in `globals.css`
- Component-specific styles using Tailwind classes
- Custom animations and transitions

## Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Heroku**

For Vercel deployment:

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

## Future Enhancements

- [ ] Backend integration for actual face swapping
- [ ] User authentication system
- [ ] Payment processing for premium features
- [ ] Image processing optimization
- [ ] Real-time progress indicators
- [ ] Social sharing features
- [ ] Advanced AI tool integrations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
