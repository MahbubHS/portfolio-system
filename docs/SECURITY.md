# Security Documentation

## Security Overview

This portfolio system implements defense-in-depth security with multiple layers of protection. Every aspect has been designed with security as a first-class concern.

## Authentication Security

### Password Security

**Hashing:**
- Algorithm: bcrypt with configurable rounds (default: 12)
- Salt: Automatically generated per password
- No password length limit (bcrypt handles truncation)
- Passwords never stored in plaintext

**Password Policy:**
- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number
- Must contain special character

**Implementation:**
```typescript
const hashedPassword = await bcrypt.hash(password, 12)
const isValid = await bcrypt.compare(password, hashedPassword)
```

### Token Security

**JWT Access Tokens:**
- Expiration: 15 minutes (short-lived)
- Algorithm: HS256
- Signed with secret key
- Includes: userId, email, role
- HttpOnly cookie storage

**JWT Refresh Tokens:**
- Expiration: 7 days
- Algorithm: HS256
- Separate secret from access token
- Token rotation on refresh
- Database-backed session validation

**Token Storage:**
```typescript
// Secure cookie settings
{
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
}
```

### Session Management

**Features:**
- Database-backed sessions
- IP address tracking
- User agent logging
- Session expiration
- Refresh token rotation
- Session invalidation on logout

**Session Model:**
```typescript
{
  id: string
  userId: string
  token: string
  refreshToken: string
  expiresAt: DateTime
  ipAddress: string
  userAgent: string
}
```

## Authorization

### Role-Based Access Control (RBAC)

**Roles:**
- ADMIN: Full system access
- EDITOR: Content management access (future)
- VIEWER: Read-only access (future)

**Implementation:**
- Middleware-based route protection
- JWT payload role verification
- Database role validation

### Route Protection

**Protected Routes:**
- `/admin/*` - Admin dashboard
- `/api/projects/*` - Project management
- `/api/blog/*` - Blog management
- `/api/files/*` - File management
- `/api/skills/*` - Skills management

**Middleware:**
```typescript
export function middleware(request: NextRequest) {
  const token = request.cookies.get('accessToken')?.value
  if (!token) return redirect('/login')
  
  const payload = verifyAccessToken(token)
  if (!payload) return unauthorized()
  
  return next()
}
```

## Input Validation

### Schema Validation

**Technology:** Zod
**Approach:** Strict validation on all inputs
**Location:** Both client and server

**Example Schema:**
```typescript
const projectSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().min(1).max(500),
  content: z.string().min(1),
})
```

### SQL Injection Prevention

**Method:** Prisma ORM parameterized queries
**Result:** Zero direct SQL concatenation

```typescript
// Safe - parameterized
const project = await prisma.project.findUnique({
  where: { id: projectId }
})

// Unsafe - never done
// const query = `SELECT * FROM projects WHERE id = '${projectId}'`
```

### XSS Prevention

**Methods:**
- React automatic escaping
- Content Security Policy
- Input sanitization
- Markdown parsing with safe configuration

**CSP Headers:**
```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
```

## API Security

### Rate Limiting

**Implementation:**
- In-memory storage (development)
- Redis recommended (production)
- Per-IP rate limiting
- Endpoint-specific limits

**Configuration:**
```typescript
const rateLimitConfig = {
  maxRequests: 100,
  windowMs: 900000, // 15 minutes
}
```

**Protected Endpoints:**
- Login: 5 requests per 15 minutes
- Registration: 3 requests per hour
- Password reset: 3 requests per hour
- File upload: 10 requests per hour

### CSRF Protection

**Method:** SameSite cookies + origin validation
**Implementation:**
- SameSite=strict on all cookies
- Origin header verification
- CSRF tokens for forms (where needed)

### CORS Policy

**Configuration:**
```typescript
{
  origin: process.env.ALLOWED_ORIGINS?.split(',') || [],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}
```

## File Upload Security

### Validation Layers

**1. MIME Type Validation**
```typescript
const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]
```

**2. File Extension Whitelist**
```typescript
const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.pdf']
```

**3. File Size Restriction**
```typescript
const maxSize = 10 * 1024 * 1024 // 10MB
```

**4. Filename Sanitization**
```typescript
const sanitizeFilename = (name: string) => {
  return name
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .toLowerCase()
}
```

### Storage Security

**Approach:**
- Files stored outside public directory
- Unique filenames (UUID-based)
- Signed URLs for access
- No direct file serving

**File Model:**
```typescript
{
  id: string
  name: string
  originalName: string
  path: string
  url: string (signed)
  mimeType: string
  size: number
}
```

## Network Security

### HTTPS Enforcement

**Methods:**
- HSTS header with preload
- Automatic redirect from HTTP to HTTPS
- Secure cookie flag in production

**HSTS Header:**
```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

### Security Headers

**Implemented Headers:**

1. **X-Frame-Options: DENY**
   - Prevents clickjacking attacks

2. **X-Content-Type-Options: nosniff**
   - Prevents MIME type sniffing

3. **X-XSS-Protection: 1; mode=block**
   - Enables XSS filtering

4. **Referrer-Policy: strict-origin-when-cross-origin**
   - Controls referrer information

5. **Permissions-Policy**
   - Restricts browser features

## Database Security

### Connection Security

**Features:**
- SSL/TLS encrypted connections
- Connection string environment variable
- No hardcoded credentials
- Connection pooling

**Configuration:**
```env
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"
```

### Query Security

**Practices:**
- Parameterized queries only
- No dynamic SQL construction
- Input validation before queries
- Proper indexing for performance

### Backup Security

**Approach:**
- Automated daily backups
- Encrypted backup storage
- Off-site backup location
- Regular restore testing

## Infrastructure Security

### Environment Variables

**Practices:**
- Never commit .env files
- Use platform-specific encryption
- Separate staging/production configs
- Regular secret rotation

**Required Secrets:**
```env
JWT_SECRET              # Min 32 characters
JWT_REFRESH_SECRET      # Min 32 characters
NEXTAUTH_SECRET         # Min 32 characters
DATABASE_URL            # Encrypted connection string
```

### Dependency Security

**Practices:**
- Regular dependency updates
- Automated vulnerability scanning
- Lock file maintenance
- Security audit on updates

**Commands:**
```bash
npm audit
npm audit fix
npm outdated
```

## Attack Prevention

### Brute Force Protection

**Login Attempts:**
- Max 5 attempts per IP
- 15-minute lockout on failure
- Exponential backoff
- Account-level tracking

**Implementation:**
```typescript
const loginAttempt = trackLoginAttempt(clientIp)
if (!loginAttempt.allowed) {
  return lockoutResponse(loginAttempt.lockoutTime)
}
```

### DDoS Protection

**Methods:**
- Cloudflare protection (recommended)
- Rate limiting per endpoint
- Request size limits
- Connection limits

### Injection Attacks

**Prevention:**
- Parameterized queries (SQL injection)
- Input validation (NoSQL injection)
- Output encoding (XSS)
- Schema validation (all inputs)

## Monitoring and Auditing

### Audit Logging

**Logged Events:**
- Authentication attempts
- CRUD operations
- File uploads/deletions
- Permission changes
- Security events

**Audit Model:**
```typescript
{
  userId: string
  action: string
  entity: string
  entityId: string
  details: string
  ipAddress: string
  userAgent: string
  createdAt: DateTime
}
```

### Security Monitoring

**Alerts:**
- Multiple failed login attempts
- Suspicious activity patterns
- Rate limit violations
- Unauthorized access attempts
- Database errors

### Error Handling

**Principles:**
- Never expose stack traces to users
- Log errors server-side
- Generic error messages to client
- Detailed logs for debugging

**Implementation:**
```typescript
try {
  // operation
} catch (error) {
  console.error('Detailed error:', error)
  return NextResponse.json(
    { error: 'An error occurred' },
    { status: 500 }
  )
}
```

## Compliance and Best Practices

### OWASP Top 10 Coverage

- ✅ A01: Broken Access Control - RBAC + middleware
- ✅ A02: Cryptographic Failures - bcrypt + HTTPS
- ✅ A03: Injection - Parameterized queries + validation
- ✅ A04: Insecure Design - Security-first architecture
- ✅ A05: Security Misconfiguration - Secure defaults
- ✅ A06: Vulnerable Components - Regular updates
- ✅ A07: Authentication Failures - Strong auth system
- ✅ A08: Software and Data Integrity - Checksums + validation
- ✅ A09: Logging Failures - Comprehensive audit logs
- ✅ A10: SSRF - Input validation + allowlisting

### Security Checklist

**Before Deployment:**
- [ ] All secrets in environment variables
- [ ] HTTPS enforced
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] File upload validation active
- [ ] Database connection encrypted
- [ ] CORS policy configured
- [ ] Error handling implemented
- [ ] Audit logging active
- [ ] Monitoring configured

**Regular Maintenance:**
- [ ] Review audit logs weekly
- [ ] Update dependencies monthly
- [ ] Rotate secrets quarterly
- [ ] Security audit annually
- [ ] Backup verification monthly
- [ ] Penetration testing annually

## Incident Response

### Security Incident Procedure

1. **Detection**
   - Monitor alerts
   - Review audit logs
   - User reports

2. **Assessment**
   - Determine severity
   - Identify affected systems
   - Collect evidence

3. **Containment**
   - Isolate affected systems
   - Revoke compromised credentials
   - Block malicious IPs

4. **Remediation**
   - Patch vulnerabilities
   - Restore from backups if needed
   - Update security controls

5. **Recovery**
   - Gradual service restoration
   - Monitor for recurrence
   - User notification if required

6. **Post-Incident**
   - Document incident
   - Update procedures
   - Implement preventive measures

## Security Contacts

For security issues:
- Email: security@yourdomain.com (create this)
- Bug bounty: Consider HackerOne for responsible disclosure

## Conclusion

This system implements comprehensive security measures across all layers. Regular reviews, updates, and monitoring ensure ongoing protection against emerging threats.
