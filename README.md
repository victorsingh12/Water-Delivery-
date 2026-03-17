# Water Online Ordering System

This workspace contains a minimal full-stack scaffold for an online water ordering system.

Backend:
- Java Spring Boot application (located in `backend/`).
- Uses MySQL (configure connection in `backend/src/main/resources/application.properties`).

Frontend:
- Static HTML/CSS/JS in `frontend/` (open `frontend/index.html` in a browser).

Quick start (local):

1. Start a MySQL instance and create a database called `waterdb`.

   Example using Docker:

   ```bash
   docker run --name water-mysql -e MYSQL_ROOT_PASSWORD=pass -e MYSQL_DATABASE=waterdb -p 3306:3306 -d mysql:8
   ```

2. Build & run backend:

   ```bash
   cd backend
   mvn spring-boot:run
   ```

3. Open frontend:

   Open `frontend/index.html` in your browser. The frontend communicates with the backend on `http://localhost:8080`.

Seeded data:
- Admin user: `admin@water.com` (password: `admin123`) — you can log in via the API or UI.
- Water types seeded: 20L, 50L, 500L at ₹20/L.

Notes
- This is a scaffold to demonstrate features: registration, login, placing orders, admin endpoints.
- For production, secure the APIs properly (JWT/OAuth), enable HTTPS, and harden configuration.
