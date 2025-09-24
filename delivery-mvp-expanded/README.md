# Delivery MVP (expanded)

Components:
- backend/  (Node.js + Express + Sequelize + SQLite)
- mobile/   (Expo React Native minimal app)
- admin/    (React admin UI scaffold)

Quickstart:
1. Backend
   - cd backend
   - npm install
   - npm run seed  # creates demo store and admin user (admin@example.com / password)
   - npm start
2. Admin (optional)
   - cd admin
   - npm install
   - npm start
3. Mobile
   - cd mobile
   - npm install
   - expo start

Notes:
- Update API base URLs in mobile/src/api.js and admin src if your backend isn't on localhost.
- This is a scaffold for an MVP. Consider adding production settings, CORS restrictions, HTTPS, and env vars before deploying.
