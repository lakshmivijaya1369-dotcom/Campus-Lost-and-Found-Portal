# Campus-Lost-and-Found-Portal
A full-stack campus lost and found portal built using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.
# CampusFind — Campus Lost and Found Portal

A responsive full-stack individual Web Technology project using HTML, CSS, JavaScript, Node.js, Express, MongoDB, GitHub and Postman.

## Features
- Responsive home page with recent lost/found reports
- Registration, login, logout and JWT-protected routes
- Create, read, update and delete item reports (CRUD)
- Search by keyword; filter by category and listing type
- Sort by item date (oldest/newest) — additional feature
- Submit claims; item owner/admin can approve or reject
- User dashboard and admin statistics/claim management
- Optional JPG/PNG/WEBP image upload through API (max 3 MB)
- Input validation, password hashing, role authorization, rate limiting and error handling
- Ten sample item records

## Requirements
- Node.js 18 or later
- MongoDB Atlas account (or local MongoDB)
- Postman

## Run locally
1. Extract the ZIP and open this folder in VS Code.
2. Open terminal in the project folder and run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. In `.env`, set your MongoDB connection string and a long random JWT secret. Never commit `.env`.
5. Seed the demo users and 10 sample listings:
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5000`.

### Demo accounts created by the seed script
- Admin: `admin@campus.edu` / `Admin@12345`
- Student: `student@campus.edu` / `Student@123`

Change these demo passwords before any public deployment. The seed script only creates demo users if they do not already exist and inserts sample listings only when the items collection is empty.

## API summary
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login, receive JWT |
| GET | `/api/auth/me` | User | Current user |
| POST | `/api/auth/logout` | User | Logout acknowledgement; client clears token |
| GET | `/api/items` | Public | Search/filter/sort items |
| GET | `/api/items/:id` | Public | Get one item |
| GET | `/api/items/mine` | User | Own listings |
| POST | `/api/items` | User | Create listing |
| PATCH | `/api/items/:id` | Owner/Admin | Update listing |
| DELETE | `/api/items/:id` | Owner/Admin | Delete listing |
| POST | `/api/claims` | User | Submit claim |
| GET | `/api/claims/mine` | User | Own claims |
| GET | `/api/claims/item/:itemId` | Owner/Admin | Claims on a listing |
| PATCH | `/api/claims/:id/review` | Owner/Admin | Approve/reject claim |
| GET | `/api/admin/stats` | Admin | Dashboard counts |
| GET | `/api/admin/claims` | Admin | All claims |
| PATCH | `/api/admin/items/:id/status` | Admin | Update item status |

Protected endpoints require `Authorization: Bearer YOUR_TOKEN`.

### Create an item using Postman
Use `POST http://localhost:5000/api/items`, Authorization → Bearer Token, Body → raw → JSON:
```json
{
  "title": "Black umbrella",
  "category": "Accessories",
  "description": "Black folding umbrella with wooden handle",
  "location": "Library entrance",
  "date": "2026-11-26",
  "type": "found",
  "imageUrl": ""
}
```
For a physical image file, use Body → form-data and a file field named `image`.

## Postman
Import `postman/CampusFind.postman_collection.json`. Set collection variables:
- `baseUrl` = `http://localhost:5000`
- `userToken` = token returned by login/register as a student
- `adminToken` = token returned by admin login
- `itemId` = an existing item ID
- `claimId` = a claim ID after submitting a claim

The collection includes at least 12 test requests. Run in a sensible order and capture screenshots of successful and failure responses for your report.

## Deployment (Render example)
1. Push this project to your own GitHub repository.
2. Create a MongoDB Atlas database and allow network access for your deployment host (use the provider's recommended secure setup).
3. Create a new Web Service on Render and connect your repository.
4. Build command: `npm install`; Start command: `npm start`.
5. Add environment variables `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `NODE_ENV=production`.
6. Deploy and open the generated URL. Test `/api/health`, registration, login, listings and claims.
7. If your host uses an ephemeral filesystem, local image uploads may not persist after redeploy. For a production deployment, configure a persistent disk or replace local uploads with an approved object-storage service.

## Important security and submission notes
- Replace demo credentials and the JWT secret before deployment.
- Do not upload `.env`, passwords or database credentials to GitHub.
- The demo admin is created by the seed script. For a real deployment, secure admin provisioning and disable public admin creation.
- Use your own screenshots and Postman run evidence. Do not claim tests passed until you have run them.
- This project report template is provided in `docs/PROJECT_REPORT_TEMPLATE.md`. Transfer it into the official Sai University report format if your instructor supplied a specific template.
- The additional feature implemented is date sorting. Confirm with your instructor that this meets the individual feature approval requirement.
- Understand the code and make it your own; the viva may ask you to explain or modify it.
