# Deployment Guide

Complete guide for deploying the portfolio system to production.

## Prerequisites

- GitHub account
- Vercel account
- Railway/Render/Supabase account (for database)
- Domain name (optional)

## Database Setup

### Option 1: Railway

1. **Create Railway Project**
   ```bash
   # Install Railway CLI
   npm i -g @railway/cli
   
   # Login
   railway login
   
   # Create new project
   railway init
   ```

2. **Add PostgreSQL**
   - Go to Railway dashboard
   - Click "New" → "Database" → "PostgreSQL"
   - Copy the database URL

3. **Configure Environment**
   ```bash
   # Set in Railway dashboard or via CLI
   railway variables set DATABASE_URL=<your-database-url>
   ```

### Option 2: Supabase

1. **Create Supabase Project**
   - Go to supabase.com
   - Create new project
   - Wait for database initialization

2. **Get Connection String**
   - Go to Settings → Database
   - Copy connection string
   - Replace password with your project password

### Option 3: Render

1. **Create PostgreSQL Database**
   - Go to render.com
   - New → PostgreSQL
   - Choose free tier or paid tier
   - Copy internal database URL

## Vercel Deployment

### 1. Prepare Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

**Via Vercel Dashboard:**

1. Go to vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

5. Add Environment Variables:
   ```
   DATABASE_URL=<your-database-url>
   JWT_SECRET=<generate-strong-secret>
   JWT_REFRESH_SECRET=<generate-strong-secret>
   NEXTAUTH_SECRET=<generate-strong-secret>
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   NODE_ENV=production
   ```

6. Click "Deploy"

**Via Vercel CLI:**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 3. Database Migration

After first deployment:

```bash
# Set environment variables locally for migration
export DATABASE_URL=<your-production-database-url>

# Run migrations
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate

# Seed initial data (optional)
npm run seed
```

## Environment Variables

### Required Variables

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-min-32-chars"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# NextAuth
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-nextauth-secret-min-32-chars"

# App
NEXT_PUBLIC_APP_URL="https://your-domain.com"
NODE_ENV="production"

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000
MAX_LOGIN_ATTEMPTS=5
LOCKOUT_DURATION=900000

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES="image/jpeg,image/png,image/webp,application/pdf"
```

### Optional Variables

```env
# Storage (S3/Cloudinary)
S3_ACCESS_KEY_ID=""
S3_SECRET_ACCESS_KEY=""
S3_BUCKET_NAME=""
S3_REGION=""

# Email
SMTP_HOST=""
SMTP_PORT=587
SMTP_USER=""
SMTP_PASSWORD=""
EMAIL_FROM=""

# Monitoring
SENTRY_DSN=""

# Analytics
GOOGLE_ANALYTICS_ID=""
```

## Custom Domain Setup

### 1. Add Domain to Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Vercel will provide DNS records

### 2. Configure DNS

Add these records at your DNS provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3. Update Environment Variables

```env
NEXTAUTH_URL=https://yourdomain.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## SSL/HTTPS

Vercel automatically provisions SSL certificates via Let's Encrypt. No additional configuration needed.

## Post-Deployment Tasks

### 1. Create Admin Account

**Option A: Using Prisma Studio**
```bash
npx prisma studio --browser none
```

**Option B: Using Database Client**
```sql
-- Generate password hash first using bcrypt
INSERT INTO users (id, email, password, name, role)
VALUES (
  gen_random_uuid(),
  'admin@yourdomain.com',
  '<bcrypt-hashed-password>',
  'Admin User',
  'ADMIN'
);
```

### 2. Configure Security Headers

Verify security headers are active:
```bash
curl -I https://yourdomain.com
```

Should see:
- `Strict-Transport-Security`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Content-Security-Policy`

### 3. Test Authentication Flow

1. Go to `/admin`
2. Should redirect to `/login`
3. Login with admin credentials
4. Should redirect to admin dashboard
5. Verify all admin features work

### 4. Enable Monitoring

**Sentry Setup:**
```bash
npm install @sentry/nextjs

# Initialize
npx @sentry/wizard -i nextjs
```

Add to `.env`:
```env
SENTRY_DSN=<your-sentry-dsn>
```

## Maintenance

### Database Backups

**Railway:**
- Automatic daily backups on paid plans
- Manual backup via dashboard or CLI

**Supabase:**
- Automatic daily backups
- Point-in-time recovery on paid plans

**Manual Backup:**
```bash
# Export database
pg_dump $DATABASE_URL > backup.sql

# Restore database
psql $DATABASE_URL < backup.sql
```

### Updates and Patches

```bash
# Update dependencies
npm update

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Rebuild and redeploy
vercel --prod
```

### Monitoring Checklist

- [ ] Check error logs in Vercel dashboard
- [ ] Monitor Sentry for exceptions
- [ ] Review database performance
- [ ] Check API response times
- [ ] Verify security headers
- [ ] Test admin authentication
- [ ] Check file upload functionality
- [ ] Review audit logs

## Rollback Procedure

If issues occur after deployment:

### Via Vercel Dashboard
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Via Vercel CLI
```bash
vercel rollback
```

### Database Rollback
```bash
# If migration causes issues
npx prisma migrate resolve --rolled-back <migration-name>
```

## Performance Optimization

### 1. Enable Caching

Add to `next.config.js`:
```js
async headers() {
  return [
    {
      source: '/static/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ]
}
```

### 2. Image Optimization

Images are automatically optimized by Next.js. Ensure you're using the `Image` component.

### 3. Enable Compression

Vercel automatically enables gzip/brotli compression.

### 4. CDN Configuration

Static assets are automatically served via Vercel Edge Network.

## Security Hardening

### 1. Environment Variables
- Never commit `.env` files
- Use Vercel's environment variable encryption
- Rotate secrets regularly

### 2. Database Security
- Use strong database password
- Enable SSL connections
- Restrict database access to specific IPs if possible

### 3. Rate Limiting
- Implement rate limiting on API routes
- Use Redis for production rate limiting
- Monitor for abuse patterns

### 4. Regular Updates
- Keep dependencies updated
- Monitor security advisories
- Apply patches promptly

## Troubleshooting

### Build Failures

**Type Errors:**
```bash
npm run type-check
```

**Dependency Issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database Connection Issues

**Check connection string:**
```bash
# Test connection
psql $DATABASE_URL
```

**Verify SSL mode:**
```env
DATABASE_URL="postgresql://...?sslmode=require"
```

### Authentication Issues

**Clear cookies:**
- Clear browser cookies
- Test in incognito mode

**Check JWT secrets:**
- Verify environment variables are set
- Ensure secrets are at least 32 characters

### File Upload Issues

**Check permissions:**
- Verify upload directory exists
- Check file size limits
- Verify MIME type configuration

## Support and Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Next.js Documentation**: https://nextjs.org/docs
- **Prisma Documentation**: https://www.prisma.io/docs
- **Railway Documentation**: https://docs.railway.app

## Conclusion

Your portfolio system is now deployed and production-ready. Regular monitoring, updates, and backups will ensure it runs smoothly and securely.
