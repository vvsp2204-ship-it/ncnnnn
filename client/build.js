const fs = require("fs");
const path = require("path");

const apiUrl = (process.env.API_BASE_URL || "https://studyconnect-backend-wyh2.onrender.com").replace(/\/+$/, "");

if (!apiUrl) {
    throw new Error("API_BASE_URL is not configured");
}

const config = `
window.API_BASE_URL = "${apiUrl}";
`;

fs.writeFileSync(
    path.join(__dirname, "js", "config.js"),
    config
);

console.log("Frontend API configuration generated!");
