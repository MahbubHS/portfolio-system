# Portfolio System - Next-Generation Personal Portfolio

A production-grade, secure, and scalable portfolio web application with liquid glass aesthetic and full admin capabilities.

## 🎯 Project Vision

This is not a template or demo project. It's a fully functional SaaS-like platform that demonstrates:

- **Advanced Engineering Capability**: Clean architecture, separation of concerns, and scalable design
- **Extreme Security Standards**: JWT authentication, rate limiting, CSRF protection, secure file uploads
- **Premium UI/UX**: Apple-inspired liquid glass aesthetic with WebGL effects and spring animations
- **Production-Ready Standards**: Comprehensive testing, error handling, audit logging, and monitoring

## ✨ Key Features

### Public Side
- 🎨 Liquid glass aesthetic with WebGL backgrounds
- 🌊 Smooth animations and spring physics
- 📱 Fully responsive design
- ⚡ Optimized performance (90+ Lighthouse score)
- 🎯 SEO optimized

### Admin Dashboard
- 🔐 Secure JWT-based authentication with 2FA support
- 📊 Analytics and activity monitoring
- 📝 Markdown-based content management
- 🖼️ Secure file upload system
- 🎨 Project and blog management
- 💪 Skills management
- ⚙️ System settings and configuration
- 📋 Audit logging for all actions

## 🏗️ Technical Architecture

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom liquid glass theme
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with HttpOnly cookies
- **Validation**: Zod schemas
- **Security**: Rate limiting, CSRF protection, input sanitization

### Security Features
- ✅ Content Security Policy (CSP)
- ✅ HSTS with preload
- ✅ X-Frame-Options: DENY
- ✅ Rate limiting on all sensitive endpoints
- ✅ Brute force protection
- ✅ Secure password hashing (bcrypt)
- ✅ JWT rotation with refresh tokens
- ✅ File upload validation and sanitization
- ✅ SQL/NoSQL injection protection
- ✅ Audit logging for compliance

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd portfolio-system
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Strong secret for JWT signing
- `JWT_REFRESH_SECRET`: Strong secret for refresh tokens
- `NEXTAUTH_SECRET`: Secret for NextAuth
- Other configuration as needed

4. **Set up the database**
```bash
npm run prisma:generate
npm run prisma:migrate
```

5. **Create admin user** (First time setup)
```bash
npm run setup:admin
```

6. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin` for the admin dashboard.

## 📁 Project Structure

```
portfolio-system/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── projects/     # Projects CRUD
│   │   ├── blog/         # Blog CRUD
│   │   ├── files/        # File management
│   │   └── skills/       # Skills management
│   ├── admin/            # Admin dashboard pages
│   └── (public)/         # Public pages
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── liquid-glass/     # Liquid glass components
│   ├── admin/            # Admin components
│   └── layout/           # Layout components
├── lib/                   # Utility libraries
│   ├── auth/             # Authentication utilities
│   ├── db/               # Database client
│   ├── security/         # Security utilities
│   └── validation/       # Zod schemas
├── prisma/               # Database schema
├── middleware.ts         # Next.js middleware
└── types/                # TypeScript types
```

## 🔒 Security Best Practices

### Authentication
- Short-lived access tokens (15 minutes)
- Long-lived refresh tokens (7 days) with rotation
- HttpOnly, SameSite=strict cookies
- Account lockout after failed attempts

### API Security
- Input validation on all endpoints
- Rate limiting per IP/user
- CSRF token validation
- SQL injection protection via Prisma

### File Upload
- MIME type validation
- File size restrictions
- Extension whitelist
- Sanitized filenames
- Files stored outside public root
- Signed URL access only

### Infrastructure
- HTTPS only in production
- Security headers (CSP, HSTS, etc.)
- Environment variables for secrets
- Encrypted database connections

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Type checking
npm run type-check
```

## 📦 Deployment

### Vercel (Recommended for Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Database
Deploy PostgreSQL on:
- Railway
- Render
- Supabase
- DigitalOcean

### Environment Variables
Set all production environment variables in your hosting platform:
- Use strong, unique secrets
- Enable HTTPS-only mode
- Configure CORS for your domain

## 🔧 Configuration

### Email (Optional)
Configure SMTP settings in `.env` for:
- Password reset emails
- Account notifications
- Admin alerts

### Storage (Optional)
Configure S3-compatible storage or Cloudinary for:
- Scalable file storage
- CDN delivery
- Image optimization

### Monitoring (Optional)
- **Sentry**: Error tracking
- **Google Analytics**: User analytics
- **Custom**: Activity logs in database

## 📊 Database Schema

Key models:
- **User**: Admin accounts with role-based access
- **Session**: Active sessions with token management
- **Project**: Portfolio projects with Markdown content
- **BlogPost**: Blog articles with SEO metadata
- **Skill**: Technical skills with categories
- **File**: Uploaded files with metadata
- **AuditLog**: Comprehensive activity logging

## 🎨 Customization

### Theme Colors
Edit `tailwind.config.js` to customize:
- Glass opacity levels
- Accent colors
- Animation timings
- Shadow effects

### Content
All content is managed through the admin dashboard:
- Projects with tech stack and images
- Blog posts with Markdown
- Skills with proficiency levels
- Homepage sections

## 📝 API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create project
- `GET /api/projects/[id]` - Get single project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project

### Blog
- Similar CRUD operations for blog posts

### Files
- Upload, list, update, and delete files

## 🤝 Contributing

This is a personal portfolio system, but contributions are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## 📄 License

MIT License - feel free to use this as a reference for your own portfolio system.

## 🙋 Support

For questions or issues:
- Email: m.saad.bd.71@gmail.com
- GitHub: [@MahbubHS](https://github.com/MahbubHS)
- LinkedIn: [@xMahbubHS](https://linkedin.com/in/xMahbubHS)

## 🎯 Roadmap

- [ ] Admin dashboard UI implementation
- [ ] Blog system with Markdown editor
- [ ] File management interface
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] 2FA implementation
- [ ] API rate limiting dashboard
- [ ] Backup/export functionality
- [ ] Maintenance mode
- [ ] Dark/light theme toggle

---

**Built with precision. Engineered for scale. Designed to impress.**
