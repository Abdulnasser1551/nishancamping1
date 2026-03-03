# Wang and Wu Guimin International L.L.C - Wholesale Shop

A modern, responsive e-commerce website for camping equipment and outdoor gear, built with Next.js, Tailwind CSS, and Shadcn UI.

## 🚀 Features

- **🎨 Modern UI/UX Design**
  - Beautiful light brown & vanilla theme
  - Smooth animations and transitions
  - Glass morphism effects
  - Professional typography and spacing

- **📱 Fully Responsive**
  - Optimized for mobile, tablet, and desktop
  - Mobile-first design approach
  - Touch-friendly interactions
  - Adaptive layouts

- **🌍 Bilingual Support**
  - English and Arabic
  - RTL layout support
  - Instant language switching

- **🔍 Advanced Search**
  - Real-time product search
  - Category filtering
  - Arabic translation search

- **🖼️ Product Images**
  - 980+ product images
  - Lazy loading optimization
  - Hover effects and zoom

- **♿ Accessibility**
  - Keyboard navigation
  - Screen reader support
  - Reduced motion support
  - Focus indicators

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Runtime**: Bun
- **Styling**: Tailwind CSS 4
- **UI Components**: Shadcn UI
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📦 Getting Started

### Prerequisites
- Node.js 18+ or Bun 1+
- Git (for Cloudflare deployment)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd wholesale-shop

# Install dependencies with Bun
bun install

# Or with npm
npm install

# Run development server
bun run dev

# Open in browser
# Visit http://localhost:3000
```

## 🌐 Deployment to Cloudflare Pages

### Method 1: Direct Upload

#### Step 1: Build the Application

```bash
cd wholesale-shop
bun run export
```

This will create a `out` folder with the static files.

#### Step 2: Deploy to Cloudflare Pages

1. **Install Wrangler CLI** (Cloudflare's CLI tool):
```bash
bun install -g wrangler
```

2. **Login to Cloudflare**:
```bash
wrangler login
```

3. **Deploy**:
```bash
bun run export
wrangler pages deploy ./out
```

### Method 2: Git Integration (Recommended)

#### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Workers & Pages**
3. Click **Create application**
4. Select **Pages**
5. Click **Connect to Git**
6. Select your GitHub repository
7. Configure build settings:
   - **Build command**: `bun run export`
   - **Build output directory**: `out`
   - **Root directory**: `/` (leave empty)
8. Click **Save and Deploy**

### Method 3: Using Cloudflare Pages CLI

```bash
# Install Wrangler
bun install -g wrangler

# Create Pages project
wrangler pages project create wholesale-shop

# Deploy
bun run export
wrangler pages deploy ./out --project-name wholesale-shop
```

## ⚙️ Environment Variables

Set these in Cloudflare Pages Dashboard > Settings > Environment variables:

```bash
NEXT_PUBLIC_SITE_URL=https://your-site.pages.dev
```

## 📝 Customization

### Colors

Edit `src/app/globals.css` to customize the theme:

```css
:root {
  --primary: #8B6914;      /* Light brown */
  --secondary: #F3E5AB;    /* Vanilla */
  --accent: #D4A574;       /* Warm brown */
  /* ... more colors */
}
```

### Products

Edit `src/data/products.ts` to add/modify products:

```typescript
export const products: Product[] = [
  {
    id: "PRODUCT-ID",
    name: "Product Name",
    category: "Category",
    price: 100,
    description: "Description",
    details: ["Detail 1", "Detail 2"],
    imageUrl: "/images/products/N1.jpg"
  },
  // ... more products
];
```

### Images

Place product images in `public/images/products/`:
- Follow naming convention: `N1.jpg`, `N2.jpg`, etc.
- Recommended format: WebP or JPEG
- Recommended size: 800x800px

## 🎯 Performance Optimization

### Image Optimization

Images are automatically optimized by Next.js Image component. To add custom images:

```typescript
<Image
  src="/images/products/N1.jpg"
  alt="Product Name"
  width={800}
  height={800}
  loading="lazy"
/>
```

### Build Optimization

```bash
# Build with production optimizations
bun run build

# Preview production build locally
bun run preview
```

## 📱 Responsive Breakpoints

- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md, lg)
- Desktop: > 1024px (xl, 2xl)

## 🔒 Security

- HTTPS is automatically enabled by Cloudflare Pages
- Set up custom domain with SSL certificate
- Configure Cloudflare Web Application Firewall (WAF)

## 📊 Analytics

### Cloudflare Analytics

Cloudflare Pages provides built-in analytics. Enable in:
Dashboard > Pages > Your Site > Analytics

### Add Google Analytics (Optional)

1. Create Google Analytics property
2. Add tracking ID to environment variable
3. Add analytics component to app

## 🆕 Updates

To update your site after making changes:

```bash
# Build and deploy
bun run export
wrangler pages deploy ./out
```

Or push to GitHub and Cloudflare will auto-deploy.

## 🐛 Troubleshooting

### Build Issues

```bash
# Clear cache
rm -rf .next out
bun run export
```

### Images Not Loading

- Check image paths in `public/images/products/`
- Verify image naming convention
- Check console for 404 errors

### RTL Issues

- Language context must be properly initialized
- Check CSS for RTL-specific styles

## 📞 Support

- **Email**: sales@wangandwu.com
- **Phone**: +968 9038 1399
- **WhatsApp**: +968 9038 1399

## 📄 License

© 2025 Wang and Wu Guimin International L.L.C. All rights reserved.

---

Built with ❤️ in Oman 🇴🇲
