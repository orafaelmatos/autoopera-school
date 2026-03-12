# SaaS for Private Teachers - Best Part School (BPS)

A comprehensive SaaS platform for private teachers (English, music, etc.) powered by Django REST Framework and React.

## Project Structure

- `backend/`: Django REST Framework API
- `frontend/`: React + Vite + TypeScript + TailwindCSS

## Backend Setup

1. `cd backend`
2. `python -m venv venv`
3. `.\venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. `pip install -r requirements.txt` (or install dependencies: `django djangorestframework djangorestframework-simplejwt django-cors-headers psycopg2-binary`)
5. `python manage.py migrate`
6. `python manage.py runserver`

## Frontend Setup

1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Features

- **Multi-role Support**: Student and Teacher dashboards.
- **Apple-inspired Dark UI**: Glassmorphism, smooth transitions, and high-fidelity components.
- **Backend API**: Full CRUD for lessons, courses, payments, and achievements.
- **JWT Auth**: Secure role-based resource access.
