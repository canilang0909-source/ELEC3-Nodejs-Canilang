# N5 - Student API

## Description
This is a simple Student API built using Node.js and the built-in HTTP module.

It allows users to view, add, update, and delete student records.
The data is stored in an array, so no database is needed.

## How to Run

1. Open the terminal inside the project folder.
2. Run the command:

   node index.js

3. Open Postman and use the endpoints below.

Base URL: http://localhost:8000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Displays all students. |
| GET | /api/students/:id | Displays one student using their ID. |
| POST | /api/students | Adds a new student. |
| PUT | /api/students/:id | Updates an existing student's information. |
| DELETE | /api/students/:id | Deletes a student using their ID. |

## Sample Student Data

- Harold - BSIT, Year 4
- Cha - BSCS, Year 3
- Charlene - BSIT, Year 1

## Notes

- All responses are returned in JSON format.
- Status code 200 means the request was successful.
- Status code 201 means a new student was created.
- Status code 404 means the requested student was not found.
- Data is stored in an array and resets when the server restarts.
