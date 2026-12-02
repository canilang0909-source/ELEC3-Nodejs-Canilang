## N6 - Middleware and API Testing

## Description

This project extends the N5 Student API with two custom middleware functions.

Logger Prints the HTTP method, URL, and date/time of every incoming request in the terminal.

jsonHeader sets Content-Type: application/json for all API responses, so the route handlers no longer repeat it.

Each middleware calls next() so the request continues to the route handler.

## How to Run :

1. Open the terminal inside this folder.
2. Run: node index.js
3. Test the endpoints in Postman or Thunder Client.

Base URL: http://localhost:8000

## API Endpoints
Method	Endpoint	Description
GET	/api/students	Displays all students.
GET	/api/students/:id	Displays one student using their ID.
POST	/api/students	Adds a new student.
PUT	/api/students/:id	Updates an existing student's information.
DELETE	/api/students/:id	Deletes a student using their ID.
Notes
All responses are JSON with the correct status code (200, 201, 404).
Data is stored in an array and resets when the server restarts.
