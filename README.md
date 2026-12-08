# Student Registry (React)

Register students, search them, edit and delete their details. Built with React and Vite. Data is saved in the browser (localStorage), so it stays after a refresh.

## Features
- Registration form with validation (name, register number, email, phone, department, year)
- Duplicate register numbers and emails are blocked
- Student details shown as ID cards
- Search by name, register number, email or phone, plus a department filter
- Edit a student (the form fills in) and delete with a confirmation dialog
- Responsive layout for desktop and mobile

## Run it
```bash
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Build and deploy to GitHub Pages
```bash
npm run deploy
```
Then on GitHub: Settings > Pages > choose the `gh-pages` branch and the `/ (root)` folder.

## Project structure
```
src/
  App.jsx                 state: students, editing, search, delete
  constants.js            departments (with colours) and years
  components/
    StudentForm.jsx       registration and edit form with validation
    SearchBar.jsx         search box and department filter
    StudentList.jsx       list, and empty states
    StudentCard.jsx       one student ID card
    ConfirmModal.jsx      delete confirmation
  hooks/useLocalStorage.js
  utils/validate.js       all validation rules
```
