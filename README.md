# LumixaTech — Agency Website (Next.js + FastAPI Monorepo)

Production-ready agency website for **LumixaTech** (`lumixatech.com`), built with a strict Blue & White light theme, modular Next.js App Router frontend, and Python FastAPI + SQLite backend.

## Project Structure

```text
.
├── frontend/          # Next.js (App Router) + TypeScript + Tailwind CSS + lucide-react
└── backend/           # Python FastAPI + Uvicorn + Pydantic + SQLite
```

## Contact Details Configured

- **Brand:** LumixaTech (`lumixatech.com`)
- **Phone / WhatsApp:** `03292208744` (`tel:+923292208744` / `https://wa.me/923292208744`)
- **Email:** `muhammadxy478@gmail.com`

---

## 1. Run the Backend (FastAPI — Port `8000`)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

> On macOS / Linux, activate the virtual environment with `source .venv/bin/activate`.

### Backend API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check and SQLite database status |
| `GET` | `/api/services` | Returns all 7 LumixaTech services |
| `POST` | `/api/contact` | Validates and saves inquiry (`name`, `email`, `phone`, `service`, `message`) to SQLite |
| `GET` | `/api/inquiries` | Returns saved inquiries ordered newest first |

Interactive API docs are available at `http://localhost:8000/docs`.

---

## 2. Run the Frontend (Next.js — Port `3000`)

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Optional Environment Variable

Create `frontend/.env.local` if your FastAPI backend runs on a different host or port:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
