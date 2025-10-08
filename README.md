# Application Submission Portal

This project is a full-stack application for submitting applications with payment integration via Razorpay. It uses **Django** for the backend and **React (Create React App)** for the frontend.

---

## Setup Instructions

### Backend (Django)

1. **Install dependencies:**
   ```sh
   pip install -r requirements.txt
   ```

2. **Configure environment variables:**
   - Create a `.env` file in your backend root (where `manage.py` is) with:
     ```
     DJANGO_SECRET_KEY=your-django-secret-key
     RAZORPAY_KEY_ID=your_razorpay_key_id
     RAZORPAY_SECRET=your_razorpay_secret
     ```

3. **Apply migrations:**
   ```sh
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create a superuser (for admin access):**
   ```sh
   python manage.py createsuperuser
   ```

5. **Run the backend server:**
   ```sh
   python manage.py runserver
   ```

### Frontend (React)

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Configure environment variables:**
   - Create a `.env` file in your React app root (where `package.json` is) with:
     ```
     REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
     ```

3. **Run the frontend:**
   ```sh
   npm start
   ```

---

## Database Schema

**Table:** `applications_application`

| Field          | Type         | Description                      |
|----------------|--------------|----------------------------------|
| id             | AutoField    | Primary Key                      |
| full_name      | CharField    | Applicant's full name            |
| email          | EmailField   | Applicant's email                |
| phone          | CharField    | Applicant's phone number         |
| gender         | CharField    | Gender                           |
| dob            | DateField    | Date of birth                    |
| bio            | TextField    | Short bio                        |
| resume         | FileField    | Uploaded resume (PDF/DOC)        |
| payment_id     | CharField    | Razorpay payment ID              |
| payment_status | CharField    | Payment status (success/pending) |
| created_at     | DateTime     | Submission timestamp             |

---

## Sample `.env` Files

### Backend (`.env` in Django root)
```
DJANGO_SECRET_KEY=your-django-secret-key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_secret
```

### Frontend (`.env` in React app root)
```
REACT_APP_RAZORPAY_KEY_ID=your_razorpay_key_id
```
