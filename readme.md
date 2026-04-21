Features
REST API Endpoints:

GET /api/students - Retrieve all students
POST /api/students - Create a new student
GET /api/students/:id - Retrieve a specific student
PUT /api/students/:id - Update a student
DELETE /api/students/:id - Delete a student
Web Interface:

A simple HTML page served at the root URL (/) with forms to add students
Display list of all students
Buttons to edit and delete students (edit uses simple prompts for demo purposes)
Data Model:

Students have: id (auto-generated), name, email, age
Files Created/Modified
server.js - Express server with API routes and static file serving
public/index.html - Web interface for interacting with the API
Running the Application
The server is already running on http://localhost:3000. You can:

Open your browser to http://localhost:3000 to access the web interface
Use API testing tools (like Postman) to interact directly with the REST endpoints
The API has been tested and is working correctly - it returns an empty array initially as expected. The application uses in-memory storage, so data will reset when the server restarts. For production use, you could add a database like MongoDB or SQLite.

Grok Code Fast 1 • 1x