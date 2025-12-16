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


# Authentication
- Requires API key (stored in localStorage for demo purposes)
- User enters Hugging Face API key (one-time setup)
- We can directly put API key on client side but which is not a good practice.
  So when User open this site, he has to enter API Key (Hugging Face API).
  Then it takes to main application, This is one kind of login Page.
# How to Run
 Prerequisites
 - Node.js
 - npm
 - Hugging Face API Key
# Clone the Project
https://github.com/Navakanth99/WeatherAssistant.git
# Screen Shots

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
