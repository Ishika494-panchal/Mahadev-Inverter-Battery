# Mahadev Inverter and Battery — MERN Stack Website

A professional business website for **Mahadev Inverter and Battery**, Surat, Gujarat, India.

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React.js + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Animations | Framer Motion |
| Icons | React Icons |

## Project Structure

```
mahadevinverterandbaatery/
├── Frontend/    # React + Tailwind app (Vite)
└── Backend/     # Node.js + Express REST API
```

## Getting Started

### Frontend

```bash
cd Frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend

```bash
cd Backend
npm install
# Copy .env.example → .env and fill in your MongoDB URI
cp .env.example .env
npm run dev
# → http://localhost:5000
```

## Important Notes

> **Business Owner:** Before going live, please update the following in `Frontend/src/data/products.js`:
> - `WHATSAPP_NUMBER` — your actual WhatsApp number (country code + number, no spaces)
> - `BUSINESS_INFO.phone` — your actual phone number  
> - `BUSINESS_INFO.email` — your actual email address  
> - `BUSINESS_INFO.address` — your full shop address  
> - `BUSINESS_INFO.mapEmbedUrl` — your pinpointed Google Maps embed URL  
> - Add actual product photos to the `imageUrl` fields  

## Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Landing page with hero, brands, categories, features |
| About | `/about` | Company story, values, brands |
| Products | `/products` | Full catalogue with filters and WhatsApp enquiry |
| Contact | `/contact` | Contact form + map + business info |

## Phase Roadmap

- [x] **Phase 1** — Frontend (complete)
- [ ] **Phase 2** — Backend setup (models, routes)
- [ ] **Phase 3** — Frontend ↔ Backend integration
- [ ] **Phase 4** — Admin panel (product CRUD, enquiry management)

