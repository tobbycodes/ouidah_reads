# Ouidah Reads

Ouidah Reads is a simple library application built with Django and React. Members can view books and borrow available ones, while librarians can manage books, members and loan records through the Django admin panel.

## 1. How to Run the Application

**Backend (Django)**

Open a terminal from the project root and run:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate for mac and venv\scripts\activate for windows
pip install Django==6.1.4
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend: http://localhost:8000

Admin panel: http://localhost:8000/admin/

**Frontend (React)**

Open a second terminal from the project root and run:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

Keep both servers running while using the application.

## 2. Demonstration Video

https://drive.google.com/file/d/1hXzTIYlFSXqAsSeMJygX_JdaJYmiZ6de/view?usp=sharing

## 3. AI Prompts and Corrections

I used AI to understand the Django implementation, connect the React frontend to the backend, debug errors and write the test.

**Errors and corrections:**

1. AI suggested creating `library/url.py` for the API routes. I did not need a separate URL file because the routes were already being handled in `config/urls.py`, as taught in class. I kept the existing structure.

2. AI initially suggested using `fetch("http://127.0.0.1:8000/api/borrow/")`, but my Django server was running at `http://localhost:8000`. This caused a browser origin error. I corrected it by using the relative API path `/api/borrow/` and configuring the Vite proxy to forward requests to `http://localhost:8000`.

I reviewed the generated code and made corrections to keep the implementation within the assessment requirements.
