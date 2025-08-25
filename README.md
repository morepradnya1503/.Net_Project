# Find My Project

## Overview
Find My Project is a full-stack web application that allows users to register, log in, and manage software projects. It features user and admin roles, project CRUD operations, and a modern, responsive UI.

---

## Technologies Used

### Frontend
- **React.js**: For building the user interface and handling client-side routing.
- **Bootstrap**: For responsive, modern UI components and layout.
- **Axios**: For making HTTP requests to the backend API.

### Backend
- **ASP.NET Core (C#)**: For building the RESTful API.
- **Entity Framework Core**: For ORM and database access.
- **SQL Server**: As the relational database.
- **JWT (JSON Web Token)**: For secure authentication and authorization.

---

## Authentication
- **JWT Authentication** is used.
- On login, the backend generates a JWT token, which is sent to the frontend and stored in localStorage.
- The token is included in the Authorization header for protected API requests.
- Passwords are hashed using SHA-256 before being stored in the database.

---

## Database Connection
- The backend connects to a SQL Server database using Entity Framework Core.
- Connection string is configured in `backend/appsettings.json`.
- The frontend does **not** connect directly to the database. Instead, it communicates with the backend API (via Axios) to perform all data operations (register, login, create/read/update/delete projects, etc).

---

## Project Structure

```
.Net Project/
	backend/    # ASP.NET Core Web API
	frontend/   # React.js app
	image/      # Project images
```

- **Backend**: Contains controllers, models, DTOs, services, and database context.
- **Frontend**: Contains React components, pages, context, and API service.

---

## Running the Project

1. **Backend**
	 - Navigate to `backend/` and run:
     
		 ```sh
		 dotnet run
		 ```
	 - The API will be available at http://localhost:5258/api (or your configured port).

2. **Frontend**
	 - Navigate to `frontend/` and run:
     
		 ```sh
		 npm install
		 npm start
		 ```
	 - The app will be available at http://localhost:3000.

---

## API Endpoints (Sample)
- POST `/api/auth/register` — Register a new user
- POST `/api/auth/login` — Login and receive JWT token
- GET `/api/project` — Get all projects (requires JWT)
- POST `/api/project` — Create a new project (requires JWT)

---

## Notes
- Make sure SQL Server is running and accessible.
- Update the connection string in `backend/appsettings.json` if needed.
- For development, CORS is enabled for http://localhost:3000.

---

## License
This project is for educational/demo purposes.