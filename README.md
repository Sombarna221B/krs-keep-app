# 📝 KRS Keep — Notes App (Enhanced v2.0)

A full-featured Google Keep-style notes application built with React + Node.js + MongoDB.

## ✨ What's New in v2.0

| Feature | Details |
|---------|---------|
| 🌙 Dark / Light Mode | Persisted theme with system preference detection |
| 🔒 Proper Auth | Private routes, JWT with userId, auto-redirect |
| 🔍 Search | Real-time search across title & content |
| 🏷️ Tags | Add tags to notes, filter by tag |
| 🎨 Note Colors | 9 color options per note |
| 📦 Archive | Archive notes instead of just deleting |
| 📌 Pin notes | Sorted pinned notes always on top |
| 🔔 Toast Notifications | Success/error/info toasts |
| ⌨️ Keyboard shortcuts | Ctrl+Enter to save, Esc to close modal |
| 🧱 Proper state mgmt | React Context for auth & theme |
| 🛡️ Security | Auth middleware uses userId (not email) in JWT |
| ✅ Input validation | Frontend + backend validation |
| 📱 Responsive | Mobile-friendly layout |

---

## 🏗 Project Structure

```
KRS_Keep_App_Enhanced/
├── backend/
│   ├── controllers/
│   │   ├── note.controller.js   # CRUD + search + archive + tags
│   │   └── user.controller.js   # register, login, profile, delete
│   ├── db/connect.js
│   ├── middleware/auth.js        # JWT middleware (userId in token)
│   ├── models/
│   │   ├── note.model.js        # title, content, tags, color, isPinned, isArchived
│   │   └── user.model.js
│   ├── routes/
│   │   ├── note.routes.js
│   │   └── user.routes.js
│   ├── utils/
│   │   ├── helpers.js           # createJWT
│   │   └── validators.js
│   ├── .env                     # ← PUT YOUR CREDENTIALS HERE
│   ├── .env.example
│   └── index.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Cards/NoteCard.jsx     # color, tags, archive, pin
    │   │   ├── modals/AddEditNoteModal.jsx  # tags + color picker
    │   │   ├── Navbar/Navbar.jsx      # search + theme toggle + archive
    │   │   └── Toast.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx        # user state + axios defaults
    │   │   └── ThemeContext.jsx       # dark/light toggle
    │   ├── pages/
    │   │   ├── Home/Home.jsx          # pinned + tag sections
    │   │   ├── SignIn/SignIn.jsx
    │   │   └── SignUp/SignUp.jsx
    │   ├── utils/
    │   │   ├── api.js                 # axios instance with interceptors
    │   │   └── helper.js              # validateEmail, getInitials, formatDate, NOTE_COLORS
    │   ├── App.jsx                    # routing with PrivateRoute + PublicRoute
    │   └── main.jsx
    └── vite.config.js                 # proxy to backend
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

---

### Step 1 — Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
DB=mongodb+srv://<your-username>:<your-password>@cluster0.xxxxx.mongodb.net/krs-keep
SECRET=your_super_secret_key_change_this
```

> ⚠️ The existing `.env` has credentials that may or may not still work. It's strongly recommended to create your own MongoDB Atlas cluster.

---

### Step 2 — Install & Run Backend

```bash
cd backend
npm install
npm run dev     # or: npm start
```

You should see:
```
🚀 KRS Keep API running on PORT: 5000
✅ MongoDB connected: cluster0.xxxxx.mongodb.net
```

Test it:
```bash
curl http://localhost:5000/health
# → {"status":"OK","timestamp":"..."}
```

---

### Step 3 — Install & Run Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open: **http://localhost:3000**

---

### Step 4 — Verify Everything Works

1. Open http://localhost:3000 → redirects to `/signin` ✓
2. Click "Create one" → sign up with name, email, password
3. After signup → auto-logged in, redirected to home ✓
4. Create a note → fill title + content → Add Note ✓
5. Try dark mode toggle in navbar ✓
6. Try search in navbar ✓
7. Try adding tags to a note ✓
8. Pin a note → appears in Pinned section ✓
9. Archive a note → click archive icon in navbar to view ✓
10. Logout → redirected to sign in ✓
11. Sign back in → notes still there ✓

---

## 🔧 API Reference

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /users/register | ❌ | Register → returns token |
| POST | /users/login | ❌ | Login → returns token |
| GET | /users/profile | ✅ | Get logged-in user |
| DELETE | /users/delete | ✅ | Delete account |

### Notes
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /notes | ✅ | Get notes (supports ?search=, ?tag=, ?archived=true) |
| POST | /notes | ✅ | Create note |
| PATCH | /notes/:id | ✅ | Update note |
| PATCH | /notes/:id/pin | ✅ | Toggle pin |
| PATCH | /notes/:id/archive | ✅ | Toggle archive |
| DELETE | /notes/:id | ✅ | Delete note |
| GET | /notes/tags/all | ✅ | Get all unique tags |

---

## 🛠 Fixes Made from v1

1. **JWT now includes userId** — auth middleware was only storing email in token, breaking note ownership
2. **cors moved to dependencies** — was in devDependencies, would fail in production
3. **PrivateRoute actually works** — was commented out in original App.jsx
4. **NoteCard pin** — was calling wrong URL (no base URL), fixed with centralized api.js
5. **Delete in NoteCard** — called fetchNotes() which was undefined prop, fixed
6. **Login error** — caught error but returned 200 status, fixed to 500
7. **Register now auto-logs in** — returns token so user doesn't need to login separately
8. **API base URL centralized** — was hardcoded `http://localhost:5000` in 6+ places

---

## 🌙 Theme

Theme is toggled via the moon/sun icon in the navbar or auth pages. Preference saved to `localStorage`.
