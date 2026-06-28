# 📝 Online Feedback Form

A full-stack feedback collection application built with **React**, **Node.js**, **Express.js**, and **MySQL**. Features a modern responsive UI, real-time statistics, search/filter/sort, pagination, toast notifications, and a complete REST API.

---

## 🚀 Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 18 (Vite), Axios, Custom CSS      |
| Backend  | Node.js, Express.js                     |
| Database | MySQL 8+ (mysql2 driver)                |
| Tooling  | dotenv, CORS, nodemon                   |

---

## 📁 Project Structure

```
online-feedback-form/
│
├── client/                        # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.jsx   # Submission form with validation
│   │   │   ├── FeedbackForm.css
│   │   │   ├── FeedbackCard.jsx   # Individual feedback card
│   │   │   ├── FeedbackCard.css
│   │   │   ├── FeedbackList.jsx   # List with search/filter/sort/pagination
│   │   │   ├── FeedbackList.css
│   │   │   ├── Navbar.jsx         # Responsive navigation bar
│   │   │   └── Navbar.css
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Main page
│   │   │   └── Home.css
│   │   ├── services/
│   │   │   └── api.js             # Axios API calls
│   │   ├── App.jsx                # Root component + Toast system
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css              # CSS variables + reset
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                        # Express backend
│   ├── config/
│   │   └── db.js                  # MySQL pool connection
│   ├── controllers/
│   │   └── feedbackController.js  # Request handlers + validation
│   ├── models/
│   │   └── feedbackModel.js       # Database query functions
│   ├── routes/
│   │   └── feedbackRoutes.js      # Route definitions
│   ├── server.js                  # Express app entry point
│   ├── .env.example               # Environment variable template
│   └── package.json
│
├── database.sql                   # Database setup + seed script
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js v18+
- MySQL 8+
- npm

### Step 1 — Clone or extract the project

```bash
cd online-feedback-form
```

### Step 2 — Set up the MySQL database

Open MySQL Workbench, DBeaver, TablePlus, or the MySQL CLI and run:

```bash
mysql -u root -p < database.sql
```

Or paste the contents of `database.sql` directly into your MySQL client.

This will:
- Create the `feedback_db` database
- Create the `feedbacks` table with the correct schema
- Insert 8 sample records for testing

### Step 3 — Configure the server environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and fill in your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=feedback_db
DB_PORT=3306
PORT=5000
```

### Step 4 — Install server dependencies

```bash
cd server
npm install
```

### Step 5 — Install client dependencies

```bash
cd ../client
npm install
```

### Step 6 — Start the backend server

```bash
cd server
npm run dev        # Development (nodemon — auto-restarts on changes)
# or
npm start          # Production
```

You should see:
```
✅ MySQL Database connected successfully
🚀 Server running at http://localhost:5000
```

### Step 7 — Start the frontend

In a new terminal:

```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🗃️ Database Schema

```sql
CREATE TABLE feedbacks (
  id          INT            NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100)   NOT NULL,
  email       VARCHAR(150)   NOT NULL,
  rating      TINYINT        NOT NULL CHECK (rating BETWEEN 1 AND 5),
  category    VARCHAR(50)    NOT NULL,
  feedback    TEXT           NOT NULL,
  created_at  DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);
```

---

## 🌐 API Documentation

Base URL: `http://localhost:5000/api`

### `GET /feedback`

Returns all feedback entries ordered by newest first.

**Response 200:**
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "rating": 5,
      "category": "Service",
      "feedback": "Outstanding service!",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### `POST /feedback`

Submit a new feedback entry.

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "rating": 5,
  "category": "Website",
  "feedback": "Excellent experience overall!"
}
```

**Validations:**
- `name` — required
- `email` — required, valid format
- `rating` — required, integer 1–5
- `category` — required (Website / Service / Support / Suggestion / Other)
- `feedback` — required, 10–500 characters

**Response 201:**
```json
{
  "success": true,
  "message": "Feedback submitted successfully!",
  "insertId": 9
}
```

**Response 400 (validation error):**
```json
{
  "success": false,
  "message": "Feedback must be at least 10 characters."
}
```

---

### `DELETE /feedback/:id`

Delete a feedback entry by ID.

**Response 200:**
```json
{
  "success": true,
  "message": "Feedback deleted successfully."
}
```

**Response 404:**
```json
{
  "success": false,
  "message": "Feedback not found."
}
```

---

### `GET /health`

Health check endpoint.

**Response 200:**
```json
{ "success": true, "message": "Server is running ✅" }
```

---

## ✨ Features

### Frontend
- **Feedback Form** — validated form with star rating, category dropdown, character counter
- **Statistics Panel** — total feedback, average rating, 5-star count, today's count
- **Search** — real-time search by name or email
- **Filter** — filter by star rating (1–5)
- **Sort** — newest / oldest / highest / lowest rating
- **Pagination** — 5 cards per page with numbered navigation
- **Skeleton Loader** — shimmer loading placeholders while fetching
- **Empty State** — illustrated empty state with contextual messaging
- **Toast Notifications** — success / error / info toasts with auto-dismiss
- **Delete Confirmation** — browser confirm dialog before deleting
- **Responsive** — mobile, tablet, and desktop layouts
- **Smooth Scroll** — navbar links scroll to sections

### Backend
- RESTful API with Express.js
- MySQL connection pooling for performance
- Input validation with descriptive error messages
- Async/await throughout
- Proper HTTP status codes (200, 201, 400, 404, 500)
- CORS configured for Vite dev server

---

## 🎨 Design Tokens

| Token          | Value     |
|----------------|-----------|
| Primary        | `#2563EB` |
| Success        | `#22C55E` |
| Danger         | `#EF4444` |
| Star           | `#F59E0B` |
| Background     | `#F5F7FA` |
| Card           | `#FFFFFF` |
| Border radius  | `12px`    |

---

## 🔧 Available Scripts

### Server
| Command       | Description                     |
|---------------|---------------------------------|
| `npm start`   | Start production server         |
| `npm run dev` | Start with nodemon (auto-reload) |

### Client
| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start Vite dev server    |
| `npm run build` | Build for production     |
| `npm run preview` | Preview production build |

---

## 🚨 Troubleshooting

**"MySQL connection failed"**
- Verify credentials in `server/.env`
- Ensure MySQL service is running: `sudo service mysql start`
- Check `DB_PORT` matches your MySQL port (default 3306)

**"Route not found" on API calls**
- Ensure the backend is running on port 5000
- Vite proxies `/api` requests to `localhost:5000` automatically

**Frontend shows blank page**
- Run `npm install` inside the `client` folder
- Ensure Vite is running on port 5173

---

## 📄 License

MIT
