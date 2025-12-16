# MyFinance – Personal Finance Tracker
# Overview
MyFinance is a responsive, full-stack personal finance tracking application designed to work seamlessly across desktop, tablet, and mobile devices. It helps users manage income and expenses efficiently with secure authentication, visual insights, automated emails, and advanced filtering options.

# Technology Stack
 - FrontEnd : React Js
 - Styling: Tailwind CSS, Recharts, Lucide React Icons
 - Backend: Spring Boot, Spring Security, RESTful APIs, Scheduled Jobs (for reminders)
 - Database & Storage :Database managed using DBViewer, Profile images stored in Cloudinary
 - Email Service: Brevo(Account activation emails, Daily reminder emails, Report delivery via email)
 
# Features
# User Authentication & Security
1. Login and Signup functionality
2. Email-based account activation
3. Users must activate their account before logging in
4. Error message shown if login is attempted without activation
5. Upload profile picture during signup(optional)
6. Secure authentication using email and password


# Application Flow
1. User lands on the Login page
2. New users register via Signup
3. Activation email is sent to the registered email
4. User must activate the account to log in
5. After login, user is redirected to the Dashboard
6. New users are prompted to add categories
7. Income and expense entries are added using categories
8. Charts, reports, and filters update dynamically
9. Charts, reports, and filters update dynamically

# Reports & Email Automation
- Export income and expense reports as Excel
- Download reports directly from the UI
- Daily reminder email at 10 PM to add transactions
- Account activation and report emails powered by Brevo

# Deployment
- Backend containerized using Docker
- Backend deployed on Render
- Frontend deployed on Netlify

# Highlights
- 📱 Works perfectly on mobile, tablet, and desktop
- 🔐 Secure authentication with email activation
- 📊 Visual insights with charts
- 📧 Automated emails & reports
- 🧩 Real-world full-stack architecture


# Screen Shots

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
