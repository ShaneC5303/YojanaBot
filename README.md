# 🏛️ YojanaBot – Government Schemes Awareness Platform

A full-stack web application that helps rural Indian citizens discover government welfare schemes they're eligible for, in their own language.

![YojanaBot](https://img.shields.io/badge/Made%20for-Rural%20India-FF6B00?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-4.x-black?style=for-the-badge&logo=express)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## ✨ Features

- 🔍 **Scheme Finder** – Filter schemes by category, income, gender, and state
- 💬 **YojanaBot Chat** – Keyword-based chatbot answering common scheme questions
- 🌐 **Multilingual** – UI available in English, Hindi, Telugu, Tamil, Marathi, Bengali, and Kannada
- 📋 **Scheme Detail Modal** – Documents needed, step-by-step application guide, and official portal links
- ⚡ **REST API** – Clean JSON API that the frontend consumes (with offline fallback)
- 🛡️ **Rate Limiting** – Built-in IP-based rate limiting (no external dependencies)

---

## 🗂️ Project Structure

```
yojanabot/
├── backend/
│   ├── data/
│   │   ├── schemes.js          # All scheme data
│   │   └── botResponses.js     # Chatbot keyword responses
│   ├── middleware/
│   │   └── index.js            # Rate limiter + request logger
│   ├── routes/
│   │   ├── schemes.js          # GET /api/schemes routes
│   │   └── chat.js             # POST /api/chat routes
│   └── server.js               # Express app entry point
├── frontend/
│   └── public/
│       └── index.html          # Single-page frontend (HTML/CSS/JS)
├── tests/
│   └── api.test.js             # API smoke tests (no test framework needed)
├── .env.example                # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/yojanabot.git
cd yojanabot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
# Edit .env if needed (defaults work for local dev)
```

### 4. Start the development server

```bash
npm run dev
```

The API will be live at `http://localhost:5000`.  
Open `frontend/public/index.html` directly in your browser, or use a tool like [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code.

### 5. Run API tests

With the server running in one terminal, open another and run:

```bash
npm test
```

---

## 📡 API Reference

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Server health check |
| `GET` | `/schemes` | Get all / filtered schemes |
| `GET` | `/schemes/:id` | Get a single scheme by ID |
| `GET` | `/schemes/categories/list` | List all categories |
| `GET` | `/chat/welcome` | Get chatbot welcome message |
| `POST` | `/chat` | Send a message to the chatbot |

---

### GET `/api/schemes`

Query parameters (all optional):

| Param | Type | Values | Example |
|-------|------|--------|---------|
| `category` | string | `agri`, `health`, `edu`, `house`, `finance`, `women` | `?category=agri` |
| `income` | string | `low`, `mid`, `high` | `?income=low` |
| `gender` | string | `male`, `female`, `any` | `?gender=female` |
| `state` | string | State name or `all` | `?state=telangana` |

**Example request:**
```bash
curl "http://localhost:5000/api/schemes?category=health&income=low"
```

**Example response:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 2,
      "name": "Ayushman Bharat PM-JAY",
      "tag": "health",
      "benefit": "₹5 lakh health cover/year",
      "eligibility": { "income": ["low", "mid"], "gender": ["any", "male", "female"] },
      "documents": ["Aadhaar Card", "Ration Card", ...],
      "steps": [...],
      "portal": "https://pmjay.gov.in"
    }
  ]
}
```

---

### POST `/api/chat`

**Request body:**
```json
{ "message": "Tell me about PM Kisan" }
```

**Response:**
```json
{
  "success": true,
  "data": {
    "text": "PM Kisan Samman Nidhi gives ₹6,000/year...",
    "quick": ["How to apply?", "Documents needed?", "Check status"]
  }
}
```

---

## 🌐 Deployment

### Deploy to Render (free tier)

1. Push your repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** `NODE_ENV=production`
5. Deploy — Render will serve both the API and the static frontend

### Deploy to Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Deploy to Vercel (API as serverless)

Add a `vercel.json` at the project root:
```json
{
  "version": 2,
  "builds": [{ "src": "backend/server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "backend/server.js" }]
}
```

Then run `vercel deploy`.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Data | In-memory JSON (easily swappable with MongoDB/PostgreSQL) |
| Fonts | Google Fonts (Baloo 2, Noto Sans) |
| Deployment | Render / Railway / Vercel |

---

## 🔮 Roadmap

- [ ] Connect to a real database (MongoDB / PostgreSQL)
- [ ] Add user authentication (save profile, get personalised results)
- [ ] Integrate AI-powered chatbot (Gemini / OpenAI API)
- [ ] Add more schemes (500+)
- [ ] SMS/WhatsApp notification for scheme deadlines
- [ ] Offline PWA support

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/add-new-scheme`
3. Commit your changes: `git commit -m 'Add: New scheme data for XYZ'`
4. Push to the branch: `git push origin feature/add-new-scheme`
5. Open a Pull Request

---

## 📄 License

MIT © YojanaBot — Built with ❤️ for Rural India 🇮🇳
