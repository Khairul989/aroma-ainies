# Project Blueprint: Bouquet Digital Catalog Website

## 1. Project Overview

This project is a **responsive digital catalog website** for a bouquet business.

Primary objectives:
- Provide a clean, mobile-friendly website where customers can browse bouquet products.
- Enable the owner (your sister) to **manage products herself** through a simple admin dashboard.
- Display product availability (Available, Unavailable, Pre-order).
- Provide an integrated CTA for ordering via WhatsApp.
- Host and run the entire system on your home server using **Docker** (Next.js app, PostgreSQL DB, Reverse Proxy).

Future Plan (Phase 2): **AI Chat Assistant** using VectorDB + LangChain + Groq/OpenAI/DeepSeek.  
But for now, **Phase 1 is strictly website + CMS + deployment**.

---

## 2. Functional Requirements — Phase 1

### 2.1 Customer-Facing Features

#### Home Page
- Hero section: business name, description, CTA button (Browse Products).
- Featured products (selectable via admin).
- Business information:
  - Location / delivery areas
  - Operating hours
  - WhatsApp contact
- Short “About Us” section.

#### Product Catalog Page
- Display all products in a responsive grid:
  - Main image
  - Product name
  - Short description
  - Starting price
  - Availability badge:
    - Available
    - Unavailable
    - Pre-order
- Filters:
  - Category
  - Availability
- Sorting options:
  - Newest
  - Price low → high / high → low

#### Product Detail Page
- Product name, full description, price details.
- Multiple images via gallery.
- Availability status.
- Notes such as lead time or customization options.
- Clear CTA:
  - Order via WhatsApp (prefilled message linking to product URL).

#### Static Pages
- About
- FAQ
- Contact (WhatsApp, Instagram/TikTok links)

#### Responsive Design
- Mobile-first layout.
- Responsive grids.
- Clean navigation (hamburger menu for mobile).

---

### 2.2 Admin-Facing Features

#### Admin Authentication
- Simple email/password login.
- Protected admin routes.

#### Dashboard Overview
- Total products.
- Status breakdown: Available / Unavailable / Pre-order.
- Quick links: Add Product, Manage Categories.

#### Product Management
- Product list with search + filters.
- Create/Edit Product:
  - Name
  - Slug (auto-generated)
  - Category
  - Base price
  - Short description
  - Full description (rich text)
  - Availability status
  - Tags (optional)
  - Is Featured (boolean)
- Image upload:
  - 1–5 images
  - Mark one image as primary
- Delete product (soft delete optional).

#### Category Management
- CRUD:
  - Name
  - Slug
  - Description (optional)

#### Settings Management
- Business name
- Tagline
- WhatsApp number
- Social media links
- Default lead time text

---

## 3. Non-Functional Requirements

- **SEO-friendly**
  - Clean URLs: `/products/<slug>`.
  - Meta tags for sharing.
- **Performance**
  - Static rendering + dynamic revalidation where possible.
  - Image optimization via Next.js `<Image>`.
- **Security**
  - Admin route protection.
  - HTTPS via reverse proxy.
- **Maintainability**
  - Clean folder structure.
  - Environment variables for config.

---

## 4. Tech Stack

### 4.1 App & Backend
- Framework: **Next.js (App Router, latest)**
- Language: **TypeScript**
- Styling: **Tailwind CSS**
- UI Components: **shadcn/ui** (optional for productivity)
- Authentication: Credentials-based (custom implementation or NextAuth)
- ORM & DB: **Prisma + PostgreSQL**
- Image Storage:
  - Local filesystem (Docker volume) for Phase 1
  - Optional upgrade to Cloudflare R2 in future

### 4.2 Database
- PostgreSQL in its own Docker container.
- Prisma migrations to manage schema.

### 4.3 Deployment
- Home server using **docker-compose**:
  - `app` (Next.js)
  - `db` (PostgreSQL)
  - `proxy` (Nginx/Caddy/Nginx Proxy Manager)

---

## 5. Architecture Overview

### 5.1 Frontend Routes (Public)
- `/` — Home
- `/products` — Catalog
- `/products/[slug]` — Product detail
- `/about`
- `/faq`
- `/contact`

### 5.2 Admin Routes
- `/admin/login`
- `/admin/dashboard`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]/edit`
- `/admin/categories`
- `/admin/settings`

### 5.3 API Routes (App Router API Handlers)
- `/api/auth/login`
- `/api/products` (GET)
- `/api/products/[slug]` (GET)
- `/api/admin/products` (CRUD)
- `/api/admin/categories` (CRUD)
- `/api/admin/settings` (CRUD)

---

## 6. Database Schema (Prisma Draft)

### User
- id
- email
- passwordHash
- createdAt
- updatedAt

### Category
- id
- name
- slug
- description?
- sortOrder?
- createdAt
- updatedAt

### Product
- id
- name
- slug
- shortDescription
- description
- basePrice
- status (ENUM: AVAILABLE, UNAVAILABLE, PREORDER)
- isFeatured (boolean)
- categoryId (FK)
- createdAt
- updatedAt

### ProductImage
- id
- productId (FK)
- url
- isPrimary
- sortOrder?

### Setting
- id
- key
- value

---

## 7. UI/UX Guidelines

### Style Direction
- Clean, modern, minimalistic.
- Color palette:
  - Soft pastels (pink/cream)
  - Neutral dark text
  - Light, airy feel suitable for bouquet business.

### Components
- Product Card
- Status Badge
- Image Gallery/Carousel
- Mobile-friendly navigation
- Admin form components (shadcn/ui recommended)

---

## 8. Admin Workflows

### Add Product Flow
1. Open `/admin/products/new`
2. Fill in details (name, price, category, descriptions)
3. Upload images
4. Set availability
5. Mark featured (optional)
6. Save product

### Update Product Flow
1. Open product list
2. Click "Edit"
3. Modify fields or availability
4. Save changes

### Category Management
- Add/edit/delete categories

### Settings Management
- Update business info and contact details

---

## 9. Deployment Plan (Docker + Homelab)

### Containers Required
- `app`: Next.js production server
- `db`: PostgreSQL
- `proxy`: Nginx/Caddy/Nginx Proxy Manager

### docker-compose Example Structure
- App container:
  - Build via multi-stage Dockerfile
  - Expose port 3000
  - Bind mount `.env`
- DB container:
  - PostgreSQL image
  - Persistent volume for data
- Proxy container:
  - Routes domain to app container
  - Handles SSL (Let’s Encrypt / Cloudflare)

### Environment Variables
For app:
- `DATABASE_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `NEXTAUTH_SECRET` (if using NextAuth)
- `WHATSAPP_NUMBER`

For PostgreSQL:
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`

---

## 10. Phase 2 (Future Plan): AI Chat Assistant

> **This phase is NOT needed for the initial website build.**  
> Only develop after the website is stable.

### Goals
- Provide AI chat widget to help customers ask about:
  - Product types
  - Pricing
  - Availability
  - Delivery radius
  - Customization options
  - FAQ

### Future Implementation Outline
1. Data extraction from PostgreSQL.
2. Embed product + FAQ data using LLM embeddings.
3. Store embeddings in Vector DB (Chroma/Qdrant/PgVector).
4. Add `/api/chat` endpoint:
   - Retrieve relevant documents
   - Generate final answer using Groq/OpenAI/DeepSeek
5. Add chat widget to website.

---

## 11. Implementation Roadmap (AI Agent Task List)

### Phase 1: Website + CMS (Start Now)
1. [x] Initialize Next.js + Tailwind project.
2. [x] Setup Prisma + PostgreSQL connection.
3. [x] Implement Prisma schema + migrations.
4. [x] Implement admin authentication (Secure + DB).
5. [x] Build admin dashboard UI.
6. [x] Build CRUD for products, categories, settings.
7. [x] Implement image upload + storage.
8. [x] Build public-facing pages (Home, Catalog, Product Detail, About, FAQ, Contact).
9. [ ] Polish responsive design.
10. [x] Create Dockerfile + docker-compose.
11. [ ] Deploy everything on home server behind reverse proxy.

### Phase 2: AI Chat (Later)
1. Setup Vector DB.
2. Create embedding pipeline.
3. Build chat API endpoint.
4. Implement chat widget in frontend.

---

## 12. Success Criteria for Phase 1

- Website fully responsive and browsable.
- Admin dashboard works without developer assistance.
- Products can be added/edited/deleted by your sister.
- Image uploads working and persistent.
- WhatsApp order flow functional.
- Entire system running smoothly via docker-compose on your home server.

