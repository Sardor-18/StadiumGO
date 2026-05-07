# StadiumGo - Stadium Admin Panel

A professional administrative dashboard for stadium owners to manage their venues, bookings, and revenue.

## Tech Stack

- **Backend**: Django, Django REST Framework, JWT Auth, PostgreSQL
- **Frontend**: React (Vite), Tailwind CSS, Lucide React
- **Design**: Modern SaaS style, responsive layout

## Features

- **Role-Based Access**: Multi-role support (Super Admin, Stadium Admin, User).
- **Dashboard**: Real-time statistics for revenue and bookings.
- **Time Slot Management**: Toggle availability and add new bookable slots.
- **Booking Management**: Complete history with payment status tracking.
- **Revenue Analytics**: Track gross earnings, platform commission (10%), and net income.

## Getting Started

### Backend Setup (Django)

1. Navigate to the backend directory:
   ```bash
   cd backend_legacy
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run migrations (important for the new custom User model):
   ```bash
   python manage.py makemigrations api
   python manage.py migrate
   ```
4. Create a Super Admin/Stadium Admin:
   ```bash
   python manage.py createsuperuser
   ```
5. Start the server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup (React)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/admin/stadium/`: List owner's stadiums.
- `GET /api/admin/timeslots/`: Manage time slots.
- `GET /api/admin/bookings/`: View bookings.
- `GET /api/admin/statistics/`: Dashboard analytics.
- `POST /api/auth/login/`: JWT authentication.

## Folder Structure

```
StadiumGO/
├── backend_legacy/      # Django REST API
│   ├── api/             # Core application logic
│   │   ├── models.py    # Custom User, Stadium, Booking models
│   │   ├── serializers.py
│   │   └── views.py     # Admin ViewSets & Stats
│   └── stadiumgo/       # Settings & URLs
└── frontend/            # React + Vite App
    └── src/
        ├── components/
        │   └── admin/   # Layout & Sidebar
        └── pages/
            └── admin/   # Dashboard, Slots, Revenue, etc.
```
