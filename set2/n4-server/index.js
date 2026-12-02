/*
Full Name: Harold Canilang
Section: IV-BSIT-A
Activity Code: n4-server
Date: November 23, 2026
*/

const http = require("http");

// dito gagawa ng HTTP server na maghahandle ng browser requests
const server = http.createServer((request, response) => {

    // Check kung homepage ung binibisita ng user
    if (request.url === "/") {

        // Status 200 means successful ung request
        response.writeHead(200, { "Content-Type": "text/plain" });

        // papakita ung mga name at section sa homepage
        response.end("Home Page\nName: Harold Canilang\nSection: IV-BSIT-A");

    } else if (request.url === "/about") {

        // Check kung About page ung hinihingi ng browser
        response.writeHead(200, { "Content-Type": "text/plain" });

        // Short description about sa sarili
        response.end("About Me\nI love playing tumbang preso nung mga time na bata pa ako");

    } else if (request.url === "/contact") {

        // Check kung Contact page ung binibisita
        response.writeHead(200, { "Content-Type": "text/plain" });

        // papakita ung contact information
        response.end("Contact Page\nEmail: canilang0909@gmail.com");

    } else {

        // Status 404 means hindi makita ung requested page
        response.writeHead(404, { "Content-Type": "text/html" });

        // Ipinapakita ungcustom 404 error page
        response.end(`
            <h1>404 - Page Not Found</h1>
            <p>Sorry, maling page po ito.</p>
        `);
    }

});

// Iniistart ung server gamit ang port 8000
server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});
