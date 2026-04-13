# 🎯 Apex Shooting Academy — Full Stack Website

Dark tactical aesthetic · React + GSAP frontend · FastAPI + AWS RDS backend

---

## Project Structure

```
shooting-academy/
├── frontend/                  # React + Vite + GSAP
│   ├── src/
│   │   ├── components/
│   │   │   ├── Loader.jsx         # Crosshair loading animation
│   │   │   ├── Navbar.jsx         # Fixed nav with scroll effect
│   │   │   ├── Hero.jsx           # Full-screen hero with GSAP
│   │   │   ├── RegisterBanner.jsx # Top CTA strip
│   │   │   ├── Registration.jsx   # Modal + form
│   │   │   ├── Weapons.jsx        # Arsenal grid
│   │   │   ├── Trainers.jsx       # Trainer cards
│   │   │   └── Owner.jsx          # Founder profile
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── backend/                   # FastAPI + SQLAlchemy + AWS RDS
    ├── main.py                # Routes & app setup
    ├── models.py              # SQLAlchemy ORM models
    ├── database.py            # RDS connection (PostgreSQL)
    ├── email_service.py       # HTML email templates + SMTP
    ├── requirements.txt
    └── .env.example           # Copy to .env and fill in values
```

---

## Quick Start (Local Dev)

### 1 — Frontend

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

### 2 — Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env            # Fill in your values
uvicorn main:app --reload --port 8000
```

The Vite dev server proxies `/api/*` → `localhost:8000` automatically.

---

## AWS RDS Setup

### Create the RDS instance

1. AWS Console → RDS → Create database
2. Engine: **PostgreSQL 15+**
3. Template: **Free tier** (dev) or **Production** (multi-AZ)
4. DB instance identifier: `apex-shooting-db`
5. Master username: `apexadmin`
6. Set a strong password → store in `.env` as `DB_PASSWORD`
7. **Connectivity**: same VPC as your EC2/ECS; enable `Publicly accessible` for dev only
8. Initial database name: `apexdb`
9. Enable **SSL/TLS** (required — already configured in `database.py`)

### After creation

Copy the endpoint URL (e.g. `apex-shooting-db.abc123.ap-south-1.rds.amazonaws.com`)
→ paste into `.env` as `DB_HOST`

Tables are created automatically on first startup via `Base.metadata.create_all()`.

---

## Email Configuration

### Option A — Gmail (dev/small scale)
1. Enable 2-Factor Auth on your Google account
2. Google Account → Security → App Passwords → generate one
3. Set `SMTP_USER` and `SMTP_PASSWORD` in `.env`

### Option B — AWS SES (production)
1. Verify your domain in AWS SES
2. Create SMTP credentials in SES console
3. Use `email-smtp.<region>.amazonaws.com` as `SMTP_HOST`
4. Port 587 (STARTTLS) — same config

---

## Environment Variables (.env)

| Variable           | Description                            |
|--------------------|----------------------------------------|
| `DB_HOST`          | RDS endpoint URL                       |
| `DB_PORT`          | Usually `5432`                         |
| `DB_NAME`          | Database name (e.g. `apexdb`)          |
| `DB_USER`          | RDS master username                    |
| `DB_PASSWORD`      | RDS master password                    |
| `SMTP_HOST`        | SMTP server (Gmail or SES)             |
| `SMTP_PORT`        | Usually `587`                          |
| `SMTP_USER`        | SMTP login email                       |
| `SMTP_PASSWORD`    | SMTP password / app password           |
| `OWNER_EMAIL`      | Academy owner's email for notifications|
| `OWNER_API_KEY`    | Secret key to access admin endpoints   |
| `FRONTEND_ORIGIN`  | React app URL (for CORS)               |

---

## API Endpoints

| Method | Route                              | Auth          | Description                    |
|--------|------------------------------------|---------------|--------------------------------|
| GET    | `/api/health`                      | None          | Health check + DB ping         |
| POST   | `/api/register`                    | None          | Submit registration            |
| GET    | `/api/registrations`               | X-API-Key     | List all registrations (admin) |
| PATCH  | `/api/registrations/{id}/status`   | X-API-Key     | Update status (admin)          |

Interactive docs: `http://localhost:8000/api/docs`

---

## Production Deployment

### Frontend → AWS S3 + CloudFront
```bash
cd frontend
npm run build          # outputs to dist/
# Upload dist/ to S3 bucket → attach CloudFront distribution
```

### Backend → EC2 / ECS / Elastic Beanstalk
```bash
# EC2 example with Nginx + Gunicorn
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Nginx config (proxy /api to backend)
```nginx
location /api/ {
    proxy_pass         http://127.0.0.1:8000;
    proxy_set_header   Host $host;
    proxy_set_header   X-Real-IP $remote_addr;
}
location / {
    root /var/www/apex-frontend;
    try_files $uri /index.html;
}
```

---

## Registration Flow

```
User fills form
      ↓
POST /api/register
      ↓
Saved to RDS (status: pending)
      ↓
Background task fires 2 emails:
  ① User → "Registration confirmed, come visit us"
  ② Owner → "New registration: [name, contact, details]"
      ↓
User sees success screen in modal
```

---

## Customisation Checklist

- [ ] Replace placeholder trainer/owner info with real bios and photos
- [ ] Add real Google Maps embed in the location section
- [ ] Update `ACADEMY_NAME`, `ACADEMY_ADDRESS`, `ACADEMY_PHONE` in `.env`
- [ ] Set a strong `OWNER_API_KEY`
- [ ] Configure custom domain in CloudFront / Route 53
- [ ] Add rate limiting (e.g. `slowapi`) to `/api/register`
- [ ] Set up CloudWatch alarms on RDS
