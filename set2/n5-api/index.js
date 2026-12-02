/*
Full Name: Harold Canilang
Section: IV-BSIT-A
Activity Code: n5-api
Date: November 23, 2026
*/

const http = require("http");

// Sample student data (array muna, no database needed)
let students = [
    { id: 1, name: "Harold", course: "BSIT", year: 4 },
    { id: 2, name: "Cha", course: "BSIT", year: 3 },
    { id: 3, name: "Charlene", course: "BSIT", year: 1 }
];

// Function para lahat ng responses is JSON format
function sendJSON(response, statusCode, data) {
    response.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    response.end(JSON.stringify(data));
}

// dito gagawa ng HTTP server
const server = http.createServer((request, response) => {

    // Kinukuha ang URL at hinahati ito into parts
    const url = new URL(request.url, "http://localhost:8000");
    const pathParts = url.pathname.split("/").filter(Boolean);

    // Check kung /api/students ung requested resource
    if (pathParts[0] !== "api" || pathParts[1] !== "students") {
        return sendJSON(response, 404, {
            message: "Resource not found"
        });
    }

    // Kinukuha ang student ID kung meron sa URL
    const studentId = Number(pathParts[2]);

    // GET - Kunin lahat ng students
    if (request.method === "GET" && pathParts.length === 2) {
        return sendJSON(response, 200, students);
    }

    // GET - Kunin ang isang student gamit ID
    else if (request.method === "GET" && pathParts.length === 3) {

        const student = students.find(item => item.id === studentId);

        if (student) {
            return sendJSON(response, 200, student);
        } else {
            return sendJSON(response, 404, {
                message: "Student not found"
            });
        }

    }

    // POST - Magdagdag ng new student
    else if (request.method === "POST" && pathParts.length === 2) {

        let requestBody = "";

        // Kinukuha ung JSON data na ipinadala ng user
        request.on("data", chunk => {
            requestBody += chunk;
        });

        request.on("end", () => {
            try {
                const newStudent = JSON.parse(requestBody);

                if (!newStudent.name || !newStudent.course || !newStudent.year) {
                    return sendJSON(response, 400, {
                        message: "Name, course, and year are required"
                    });
                }

                // Automatic na gumagawa ng bagong ID
                const newId = students.length > 0
                    ? Math.max(...students.map(item => item.id)) + 1
                    : 1;

                const student = {
                    id: newId,
                    name: newStudent.name,
                    course: newStudent.course,
                    year: newStudent.year
                };

                students.push(student);

                return sendJSON(response, 201, student);

            } catch (error) {
                return sendJSON(response, 400, {
                    message: "Invalid JSON data"
                });
            }
        });

    }

    // PUT - I-update ung existing student
    else if (request.method === "PUT" && pathParts.length === 3) {

        let requestBody = "";

        request.on("data", chunk => {
            requestBody += chunk;
        });

        request.on("end", () => {
            try {
                const updatedStudent = JSON.parse(requestBody);

                const studentIndex = students.findIndex(
                    item => item.id === studentId
                );

                if (studentIndex === -1) {
                    return sendJSON(response, 404, {
                        message: "Student not found"
                    });
                }

                // Ina-update ung student information
                students[studentIndex] = {
                    ...students[studentIndex],
                    ...updatedStudent,
                    id: studentId
                };

                return sendJSON(response, 200, students[studentIndex]);

            } catch (error) {
                return sendJSON(response, 400, {
                    message: "Invalid JSON data"
                });
            }
        });

    }

    // DELETE - burahin ung student gamit ang ID
    else if (request.method === "DELETE" && pathParts.length === 3) {

        const studentIndex = students.findIndex(
            item => item.id === studentId
        );

        if (studentIndex === -1) {
            return sendJSON(response, 404, {
                message: "Student not found"
            });
        }

        // Tinatanggal ung student sa array
        const deletedStudent = students.splice(studentIndex, 1);

        return sendJSON(response, 200, {
            message: "Student deleted successfully",
            student: deletedStudent[0]
        });

    }

    // Kapag hindi supported ung request
    else {
        return sendJSON(response, 405, {
            message: "Method not allowed"
        });
    }

});

// iniistart ung server sa port 8000
server.listen(8000, () => {
    console.log("Student API running at http://localhost:8000");
});
