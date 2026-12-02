/*
Full Name: Harold Canilang
Section: IV-BSIT-A
Activity Code: n5-api
Date: November 24, 2026
*/

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Juan", course: "BSIT", year: 2 },
    { id: 2, name: "Maria", course: "BSCS", year: 3 }
];

// 1. Logger Middleware
function logger(request, response, next) {
    // Ipinapakita ung method, URL, at date/time ng bawat request
    console.log(
        request.method,
        request.url,
        new Date().toLocaleString()
    );

    next();
}

// 2. JSON Header Middleware
function jsonHeader(request, response, next) {
    // Automatic na ginagawang JSON ung response ng API
    response.setHeader("Content-Type", "application/json");
    next();
}

// Pinapatakbo muna ung dalawang middleware bago ung route handler
function runMiddleware(request, response, handler) {
    logger(request, response, () => {
        jsonHeader(request, response, () => {
            handler(request, response);
        });
    });
}

// Para mag-send ng JSON response kasama ung status code
function sendJSON(response, statusCode, data) {
    response.writeHead(statusCode);
    response.end(JSON.stringify(data));
}

// Binabasa ung data na ipinapadala sa POST at PUT requests
function getBody(request, callback) {
    let body = "";

    request.on("data", chunk => {
        body += chunk;
    });

    request.on("end", () => {
        try {
            callback(null, JSON.parse(body || "{}"));
        } catch (error) {
            callback(error);
        }
    });
}

// Route Handler
function handleRequest(request, response) {
    // Kinukuha ung URL, path, at HTTP method ng request
    const url = new URL(request.url, "http://localhost");
    const path = url.pathname;
    const method = request.method;

    // GET all students
    if (path === "/api/students" && method === "GET") {
        return sendJSON(response, 200, students);
    }

    // GET: Kunin ung isang student gamit ang ID
    if (path.startsWith("/api/students/") && method === "GET") {
        const id = Number(path.split("/")[3]);
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendJSON(response, 404, {
                message: "Student not found"
            });
        }

        return sendJSON(response, 200, student);
    }

    // POST - Add student
    if (path === "/api/students" && method === "POST") {
        return getBody(request, (error, data) => {
            if (error) {
                return sendJSON(response, 400, {
                    message: "Invalid JSON"
                });
            }
            // Gumagawa ng bagong ID for student
            const newStudent = {
                id: students.length
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1,
                name: data.name,
                course: data.course,
                year: data.year
            };

            students.push(newStudent);

            sendJSON(response, 201, {
                message: "Student added successfully",
                student: newStudent
            });
        });
    }

    // PUT - Update student
    if (path.startsWith("/api/students/") && method === "PUT") {
        const id = Number(path.split("/")[3]);
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendJSON(response, 404, {
                message: "Student not found"
            });
        }

        return getBody(request, (error, data) => {
            if (error) {
                return sendJSON(response, 400, {
                    message: "Invalid JSON"
                });
            }
             // Ina-update lang ung fields na may bagong value
            student.name = data.name ?? student.name;
            student.course = data.course ?? student.course;
            student.year = data.year ?? student.year;

            sendJSON(response, 200, {
                message: "Student updated successfully",
                student: student
            });
        });
    }

    // DELETE - Remove student
    if (path.startsWith("/api/students/") && method === "DELETE") {
        const id = Number(path.split("/")[3]);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendJSON(response, 404, {
                message: "Student not found"
            });
        }

        students.splice(index, 1);

        return sendJSON(response, 200, {
            message: "Student deleted successfully"
        });
    }

    // Kapag walang matching route,  404 ung response
    sendJSON(response, 404, {
        message: "Route not found"
    });
}

// Gumagawa ng HTTP server at dinadaan muna sa middleware ung bawat request
const server = http.createServer((request, response) => {
    runMiddleware(request, response, handleRequest);
});

// Start server
server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});
