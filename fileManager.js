// fileManager.js
const fs = require("fs");
const path = require("path");

// 1️⃣ Create a log file (Synchronous)
function createLogFile() {
  try {
    const timestamp = new Date().toISOString();
    fs.writeFileSync("activity.log", `Assessment started at ${timestamp}\n`);
    console.log("Log file created successfully.");
  } catch (err) {
    console.error("Error creating log file:", err.message);
  }
}

// 2️⃣ Append a log entry (Asynchronous)
function appendLog(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${message}\n`;

  fs.appendFile("activity.log", logMessage, (err) => {
    if (err) {
      console.error("Error appending log:", err.message);
    } else {
      console.log("Log appended successfully.");
    }
  });
}

// 3️⃣ Read all logs (Synchronous)
function readLogs() {
  try {
    const data = fs.readFileSync("activity.log", "utf-8");
    console.log("\n===== LOG FILE CONTENTS =====");
    console.log(data);
  } catch (err) {
    console.error("Error reading logs:", err.message);
  }
}

// 4️⃣ Create 'data' directory (Asynchronous)
function createDirectory() {
  fs.mkdir("data", { recursive: true }, (err) => {
    if (err) {
      console.error("Error creating directory:", err.message);
    } else {
      console.log("Directory 'data' created successfully.");
    }
  });
}

// 5️⃣ List all files (Synchronous)
function listFiles() {
  try {
    const files = fs.readdirSync(".");
    console.log("\n===== FILES IN CURRENT DIRECTORY =====");
    files.forEach((file) => console.log(file));
  } catch (err) {
    console.error("Error listing files:", err.message);
  }
}

// ======================
// Demonstration Section
// ======================

function demo() {
  console.log("\n=== Starting File Manager Demo ===\n");

  createLogFile();                   // Sync
  appendLog("First log entry");      // Async
  appendLog("Second log entry");     // Async
  createDirectory();                 // Async

  setTimeout(() => {
    listFiles();                     // Sync
    readLogs();                      // Sync
  }, 500); // Small delay to allow async writes to finish
}

// Run demo
demo();

// Export functions (if needed in another file)
module.exports = {
  createLogFile,
  appendLog,
  readLogs,
  createDirectory,
  listFiles,
};

