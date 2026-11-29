@echo off
start "Carvala Backend" cmd /k "cd backend && npm start"
start "Carvala Frontend" cmd /k "cd frontend && npm run dev"
start "Carvala Admin" cmd /k "cd admin-panel && npm run dev"
timeout /t 4
start http://localhost:5173
start http://localhost:5174
