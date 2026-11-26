const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// Create server
const server = http.createServer((req, res) => {

    let filePath;

    // Routing
    if (req.url === "/home") {
        filePath = "home.html";
    }
    else if (req.url === "/about") {
        filePath = "about.html";
    }
    else if (req.url === "/contact") {
        filePath = "contact.html";
    }
    else {
        filePath = "404.html";
        res.statusCode = 404;
    }

    // Get HTML file path
    const fullPath = path.join(__dirname, "pages", filePath);

    // Read HTML file asynchronously
    fs.readFile(fullPath, "utf8", (error, data) => {

        if (error) {
            res.writeHead(500, {
                "Content-Type": "text/plain"
            });
            res.end("500 - Internal Server Error");
            return;
        }

        if (res.statusCode !== 404) {
            res.statusCode = 200;
        }

        res.setHeader("Content-Type", "text/html");
        res.end(data);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
