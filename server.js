const http = require("http");

const PORT = process.env.PORT || 8080;
const VERSION = process.env.APP_VERSION || "local";

const server = http.createServer((req, res) => {
    if (req.url === "/version") {
        return res.end(VERSION);
    }

    if (req.url === "/health") {
        return res.end("OK");
    }

    res.end("Hello from Version 2");
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

// hi