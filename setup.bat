@echo off
title CRUD App Folder Structure Creator

echo ============================================
echo     Creating CRUD App Project Structure
echo ============================================

:: Root Folder
mkdir crud-app
cd crud-app

:: ==========================
:: Backend
:: ==========================

mkdir backend
cd backend

mkdir app
cd app

mkdir core
mkdir models
mkdir schemas
mkdir routes
mkdir services
mkdir utils

:: Python Files
type nul > main.py

cd core
type nul > config.py
type nul > database.py
cd ..

cd models
type nul > student_model.py
cd ..

cd schemas
type nul > student_schema.py
cd ..

cd routes
type nul > student_routes.py
cd ..

cd services
type nul > student_service.py
cd ..

cd utils
type nul > objectid.py
cd ..

cd ..

:: Backend Root Files
type nul > .env
type nul > requirements.txt
type nul > student.db

cd ..

:: ==========================
:: Frontend
:: ==========================

mkdir frontend
cd frontend

mkdir public
mkdir src

cd src

mkdir api
mkdir assets
mkdir components
mkdir pages
mkdir services

:: API
cd api
type nul > axios.js
cd ..

:: Components
cd components
type nul > Navbar.jsx
type nul > StudentForm.jsx
type nul > StudentTable.jsx
type nul > Loader.jsx
cd ..

:: Pages
cd pages
type nul > Home.jsx
cd ..

:: Services
cd services
type nul > studentService.js
cd ..

:: Main React Files
type nul > App.jsx
type nul > main.jsx
type nul > App.css
type nul > index.css

cd ..

:: Frontend Root Files
type nul > package.json
type nul > vite.config.js

cd ..

echo.
echo ============================================
echo      Project Structure Created Successfully!
echo ============================================
echo.
pause