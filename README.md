# Blog Website Backend

Minimal backend for a blog website (Node.js + Express + MongoDB).

**Quick start**

- Install dependencies:

```powershell
npm install
```

- Create a `.env` file in the project root (this file is ignored by git).

- Example env variables (do NOT commit secrets):

```
MONGO_URL=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
# any cloud or storage keys if used (CLOUDINARY_*, etc.)
```

- Start the server:

```powershell
npm start
# or
node index.js
```

**Project structure (important files)**

- `index.js` / `server.js`: app entry
- `config/db.js`: MongoDB connection
- `routes/authRoutes.js`: authentication routes
- `routes/blogRoutes.js`: blog CRUD routes
- `controllers/`: route handlers
- `models/`: Mongoose models
- `middlewares/`: auth, upload, and token verification

**API (examples)**

- Register: `POST /api/auth/register` (body: `username`, `email`, `password`)
- Login: `POST /api/auth/login` (body: `email`, `password`)
- Create blog: `POST /api/blogs/` (authenticated, form-data or JSON)
- Get blogs: `GET /api/blogs/`

Adjust endpoints as needed — see `routes/` for exact paths and payloads.

**Notes & next steps**

- `.env` is ignored; add a `.env.sample` with placeholder keys if you want.
- Consider adding a `README` section per endpoint with request/response examples.

---
Generated and added by repository maintainer.
