# Getting Started Guide

Welcome to your next-generation portfolio system! This guide will help you get up and running quickly.

## 📋 What You've Got

This is a **production-grade, fully scalable portfolio system** with:

✅ **Liquid Glass UI** - Apple-inspired aesthetic with WebGL animations  
✅ **Secure Authentication** - JWT-based with refresh tokens and HttpOnly cookies  
✅ **Full Admin Dashboard** - Manage projects, blog posts, skills, and files  
✅ **Extreme Security** - Rate limiting, CSRF protection, input validation  
✅ **Production-Ready** - Comprehensive error handling, audit logging, monitoring  
✅ **Scalable Architecture** - Clean separation of concerns, modular design  

## 🚀 Quick Start (5 Minutes)

### 1. Install Dependencies

```bash
cd portfolio-system
npm install
```

### 2. Set Up Database

You have two options:

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL (if not installed)
# macOS: brew install postgresql
# Ubuntu: sudo apt install postgresql

# Create database
createdb portfolio
```

**Option B: Cloud Database (Recommended)**
- Go to [Railway](https://railway.app) or [Supabase](https://supabase.com)
- Create a new PostgreSQL database
- Copy the connection string

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and set:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio"
JWT_SECRET="your-super-secret-key-change-this"
JWT_REFRESH_SECRET="your-refresh-secret-change-this"
NEXTAUTH_SECRET="your-nextauth-secret-change-this"
```

### 4. Run Database Migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 5. Create Admin Account

```bash
npm run setup:admin
```

Follow the prompts to create your admin user.

### 6. Start Development Server

```bash
npm run dev
```

Visit:
- **Public Site**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Login**: http://localhost:3000/login

## 📁 Project Structure

```
portfolio-system/
├── app/                      # Next.js App Router
│   ├── api/                 # API Routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── projects/       # Projects CRUD
│   │   ├── blog/           # Blog management
│   │   └── files/          # File uploads
│   ├── admin/              # Admin dashboard (protected)
│   ├── login/              # Login page
│   └── page.tsx            # Public homepage
│
├── components/              # React Components
│   ├── liquid-glass/       # Liquid glass UI components
│   ├── ui/                 # Base UI components
│   └── admin/              # Admin-specific components
│
├── lib/                     # Core Libraries
│   ├── auth/               # JWT utilities
│   ├── db/                 # Prisma client
│   ├── security/           # Security utilities
│   └── validation/         # Zod schemas
│
├── prisma/                  # Database
│   └── schema.prisma       # Database schema
│
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md     # System architecture
│   ├── DEPLOYMENT.md       # Deployment guide
│   └── SECURITY.md         # Security documentation
│
└── middleware.ts           # Route protection
```

## 🎨 Customizing Your Portfolio

### 1. Update Personal Information

Edit `app/page.tsx` to customize:
- Your name and title
- About section content
- Skills and technologies
- Contact information

### 2. Customize Theme

Edit `tailwind.config.js` to modify:
- Color scheme
- Animation timings
- Glass effect opacity
- Typography

### 3. Add Your Projects

1. Login to `/admin`
2. Navigate to Projects
3. Click "New Project"
4. Fill in details:
   - Title and description
   - Tech stack
   - Cover image
   - Live URL / GitHub URL
   - Markdown content

### 4. Upload Your Resume

1. Go to Files in admin
2. Upload your resume PDF
3. Link it in your About section

## 🔐 Security Features

Your system includes enterprise-level security:

**Authentication:**
- ✅ JWT with short expiration (15 min)
- ✅ Refresh token rotation
- ✅ HttpOnly, SameSite cookies
- ✅ Brute force protection (5 attempts)

**API Security:**
- ✅ Input validation (Zod schemas)
- ✅ Rate limiting
- ✅ CSRF protection
- ✅ SQL injection prevention (Prisma)

**File Uploads:**
- ✅ MIME type validation
- ✅ File size limits (10MB)
- ✅ Extension whitelist
- ✅ Sanitized filenames

**Infrastructure:**
- ✅ Security headers (CSP, HSTS)
- ✅ HTTPS enforcement
- ✅ Encrypted database connections
- ✅ Audit logging

## 📊 Admin Dashboard Features

### Projects Management
- Create, edit, delete projects
- Markdown editor with live preview
- Tech stack tagging
- Featured project toggle
- Draft/Published workflow

### Blog System
- Full Markdown support
- SEO metadata
- Tags and categories
- Scheduled publishing
- View counter

### Skills Management
- Add technical skills
- Set proficiency levels
- Categorize by type
- Visibility control

### File Management
- Drag-and-drop uploads
- File categorization
- Tagging system
- Secure storage
- File preview

### Analytics & Audit
- View statistics
- Activity logs
- Login history
- Security events

## 🚢 Deploying to Production

### Quick Deploy to Vercel

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo>
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Add environment variables
   - Deploy!

3. **Set Up Database:**
   - Use Railway, Supabase, or Render
   - Copy DATABASE_URL to Vercel

**Detailed deployment guide:** See `docs/DEPLOYMENT.md`

## 🔧 Development Workflow

### Running Tests
```bash
npm test                 # Run all tests
npm run test:watch       # Watch mode
```

### Type Checking
```bash
npm run type-check       # TypeScript type checking
```

### Linting
```bash
npm run lint             # ESLint
```

### Database Management
```bash
npm run prisma:studio    # Open Prisma Studio
npm run prisma:migrate   # Create migration
```

## 📖 Documentation

- **Architecture:** `docs/ARCHITECTURE.md` - System design and patterns
- **Deployment:** `docs/DEPLOYMENT.md` - Production deployment guide
- **Security:** `docs/SECURITY.md` - Security measures and best practices

## 🎯 Next Steps

1. ✅ Customize your homepage content
2. ✅ Add your projects
3. ✅ Upload your resume
4. ✅ Configure your skills
5. ✅ Write your first blog post
6. ✅ Deploy to production
7. ✅ Connect your domain
8. ✅ Share with the world!

## 💡 Tips & Best Practices

### Content Creation
- Use Markdown for rich content
- Add high-quality images
- Write detailed project descriptions
- Include links to live demos
- Showcase your best work first

### Security
- Use strong, unique passwords
- Enable 2FA when available
- Rotate secrets regularly
- Monitor audit logs
- Keep dependencies updated

### Performance
- Optimize images before upload
- Use WebP format when possible
- Keep Markdown content reasonable
- Monitor Lighthouse scores
- Test on multiple devices

### SEO
- Fill in SEO metadata for blog posts
- Use descriptive titles and descriptions
- Add alt text to images
- Keep URLs clean and readable
- Submit sitemap to search engines

## 🆘 Troubleshooting

### Database Connection Issues
```bash
# Test connection
psql $DATABASE_URL

# Regenerate Prisma client
npm run prisma:generate
```

### Build Errors
```bash
# Clear cache
rm -rf .next node_modules
npm install
```

### Authentication Issues
- Check JWT secrets are set
- Verify cookies are enabled
- Clear browser cookies
- Try incognito mode

## 📞 Support

Need help? Check these resources:

- **Documentation:** See `docs/` folder
- **Issues:** GitHub issues (if public repo)
- **Email:** m.saad.bd.71@gmail.com

## 🎉 You're Ready!

Your portfolio system is now set up and ready to showcase your work. This is a production-grade application that demonstrates:

- **Engineering Excellence** - Clean architecture and best practices
- **Security Awareness** - Enterprise-level security measures
- **Design Skills** - Premium UI/UX with liquid glass aesthetic
- **Full-Stack Capability** - Complete frontend and backend implementation

**Build something amazing! 🚀**

---

*Remember: This is not just a portfolio. It's a demonstration of your engineering maturity, security consciousness, and ability to build production-ready systems.*
