# Personal Site - Quick Start

## 🎨 Customize

Edit `src/lib/config.ts` to change:
- Your name, title, and description
- Social links (GitHub, LinkedIn, Twitter, Email)
- Hero roles (typewriter animation)
- About section content
- Skills by category
- Projects
- Experience
- Testimonials
- Blog posts
- Theme colors

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push to GitHub: `git init && git add . && git commit -m "Initial commit" && git push`
2. Go to vercel.com
3. Import your repository
4. Deploy!

## 📁 Project Structure

```
personal-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx    # SEO, metadata
│   │   ├── page.tsx      # Main page
│   │   └── globals.css   # Styles
│   ├── components/
│   │   └── sections.tsx  # All sections
│   └── lib/
│       └── config.ts     # YOUR CONTENT HERE
├── public/
│   ├── resume.pdf        # Add your resume
│   ├── og-image.png      # Open Graph image
│   └── avatars/         # Testimonial avatars
└── package.json
```

## ✨ Features

- 🌙 Dark mode with gradient theme
- ⌨️ Typewriter hero animation
- 🎨 Glass morphism design
- 📱 Fully responsive
- 🔍 SEO optimized
- ⚡ Fast (Next.js 16 + Turbopack)
- 🎭 Framer Motion animations
- 📊 Vercel Analytics ready

## 📝 Add Your Resume

1. Add your resume as `public/resume.pdf`
2. Add your Open Graph image as `public/og-image.png` (1200x630px)
3. Add testimonial avatars to `public/avatars/`

## 🛠️ Local Development

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🔗 Update Social Links

In `src/lib/config.ts`:

```typescript
social: {
  github: "https://github.com/YOUR_USERNAME",
  linkedin: "https://linkedin.com/in/YOUR_USERNAME",
  twitter: "https://twitter.com/YOUR_USERNAME",
},
email: "your@email.com",
```