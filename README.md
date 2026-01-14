# Artfolio MVP - Online Art Selling Platform

A beautiful, minimal, zero-cost web platform for showcasing and selling artwork. Built with Next.js, Tailwind CSS, ShadCN UI, Framer Motion, and Supabase.

![Built with Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

---

## ✨ Features

- **Gallery-First Design** - Minimal UI that puts artwork front and center
- **Responsive & Fast** - Optimized for mobile and desktop with Next.js Image
- **SEO Optimized** - Server-side rendering for better discoverability
- **Smooth Animations** - Powered by Framer Motion
- **Zero Cost** - Free hosting on Vercel, free database with Supabase
- **Manual Purchase Flow** - Orders via WhatsApp/Instagram DMs (MVP)
- **Easy Content Management** - Update artworks via Supabase dashboard

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| UI Components | ShadCN UI |
| Animations | Framer Motion |
| Backend | Supabase (PostgreSQL) |
| Storage | Supabase Storage |
| Hosting | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9.0 or higher
- npm or yarn
- A Supabase account (free tier)

### 1. Clone and Install

```bash
# Navigate to the project
cd j-money

# Install dependencies
npm install
```

### 2. Set Up Supabase

Follow the detailed instructions in [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md):

1. Create a Supabase project
2. Run the SQL schema from `supabase-schema.sql`
3. Create the `artworks` storage bucket
4. Copy your credentials

### 3. Configure Environment Variables

Create a `.env.local` file (use `.env.example` as reference):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_WHATSAPP_NUMBER=1234567890
NEXT_PUBLIC_INSTAGRAM_HANDLE=j_art
NEXT_PUBLIC_ARTIST_EMAIL=contact@j-art.com
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your site.

---

## 📁 Project Structure

```
j-money/
├── app/
│   ├── layout.tsx              # Root layout with SEO
│   ├── page.tsx                # Landing page
│   ├── gallery/
│   │   └── page.tsx           # Gallery page
│   └── artwork/
│       └── [id]/
│           └── page.tsx       # Artwork detail page
├── components/
│   ├── layout/
│   │   ├── Header.tsx         # Site header
│   │   └── Footer.tsx         # Site footer
│   ├── artwork/
│   │   ├── ArtworkCard.tsx    # Artwork preview card
│   │   ├── ArtworkGrid.tsx    # Grid layout
│   │   └── ArtworkDetail.tsx  # Full artwork display
│   ├── home/
│   │   ├── Hero.tsx           # Hero section
│   │   ├── FeaturedArtworks.tsx
│   │   ├── AboutArtist.tsx
│   │   └── HowToBuy.tsx
│   └── ui/                     # ShadCN components
├── lib/
│   ├── supabase.ts            # Supabase client & helpers
│   └── utils.ts               # Utility functions
├── types/
│   └── artwork.ts             # TypeScript types
├── public/                     # Static assets
├── supabase-schema.sql        # Database schema
├── ADMIN_GUIDE.md             # Content management guide
└── .env.local                 # Environment variables (gitignored)
```

---

## 📝 Managing Content

All content is managed through the Supabase dashboard. See [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md) for detailed instructions on:

- Adding new artworks
- Uploading images
- Updating prices and availability
- Featuring artworks on homepage
- Marking items as sold

---

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables (from `.env.local`)
6. Click "Deploy"

Your site will be live in ~2 minutes!

### Post-Deployment

-  Add your custom domain (optional)
-  Verify all artworks load correctly
-  Test WhatsApp links on mobile
-  Check SEO with Google Search Console

---

## 🎨 Customization

### Branding

Update these files to customize branding:
- `app/layout.tsx` - Site title and metadata
- `components/layout/Header.tsx` - Logo and artist name
- `components/layout/Footer.tsx` - Social links and bio

### Styling

- `app/globals.css` - Color variables and theme
- `tailwind.config.ts` - Extended Tailwind configuration

### Content

All editable content placeholders are marked with comments.
Search for `TODO:` in the codebase to find customization points.

---

## 📊 SEO Features

-  Server-side rendering for all pages
-  Dynamic metadata for artwork pages
-  Open Graph tags for social sharing
-  Semantic HTML structure
-  Optimized images with Next.js Image
-  Fast page loads (target: \< 2s)

---

## 🔒 Security

- Row Level Security (RLS) enabled on Supabase
- Public read-only access to artworks
- No sensitive data exposed
- Environment variables for secrets

---

## 🐛 Troubleshooting

### Build Errors

**Node version issue:**
```bash
# Check your Node version
node -v  # Should be >= 20.9.0

# Update if needed
```

### Images Not Loading

1. Check Supabase bucket is set to public
2. Verify `image_url` in database is correct
3. Check Next.js image configuration in `next.config.ts`

### Supabase Connection Issues

1. Verify `.env.local` has correct credentials
2. Check Supabase project is not paused (free tier)
3. Confirm RLS policies allow public read access

---

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [ShadCN UI](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

---

## 🗺 Roadmap

This is the MVP (Stage 1 of 5). Future enhancements:

- **Stage 2**: Payment gateway integration (Stripe/Razorpay)
- **Stage 3**: Artist dashboard & order management
- **Stage 4**: Multi-artist marketplace
- **Stage 5**: Analytics & recommendations

---

## 📄 License

This project is for personal use. Feel free to adapt for your own art business.

---

## 🤝 Contributing

This is a personal project, but suggestions are welcome! Open an issue if you find bugs or have ideas.

---

**Built with ❤️ for artists who want full control over their online presence.**
