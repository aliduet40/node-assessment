// asyncFileHandler.js
const fs = require("fs");

// ------------------------------
// 1️⃣ Using Callbacks
// ------------------------------
function processFileCallback(filename, callback) {
  fs.readFile(filename, "utf-8", (err, data) => {
    if (err) {
      return callback(`Error reading file: ${err.message}`);
    }

    const upperData = data.toUpperCase();
    const newFile = filename.replace(/(\.[^.]*)$/, "-processed$1");

    fs.writeFile(newFile, upperData, (err) => {
      if (err) {
        return callback(`Error writing file: ${err.message}`);
      }
      callback(`Callback: File processed successfully → ${newFile}`);
    });
  });
}

// ------------------------------
// 2️⃣ Using Promises
// ------------------------------
function processFilePromise(filename) {
  const newFile = filename.replace(/(\.[^.]*)$/, "-processed$1");

  return fs.promises
    .readFile(filename, "utf-8")
    .then((data) => data.toUpperCase())
    .then((upperData) => fs.promises.writeFile(newFile, upperData))
    .then(() => `Promise: File processed successfully → ${newFile}`)
    .catch((err) => `Error: ${err.message}`);
}

// ------------------------------
// 3️⃣ Using Async/Await
// ------------------------------
async function processFileAsync(filename) {
  try {
    const data = await fs.promises.readFile(filename, "utf-8");
    const upperData = data.toUpperCase();
    const newFile = filename.replace(/(\.[^.]*)$/, "-processed$1");
    await fs.promises.writeFile(newFile, upperData);
    return `Async/Await: File processed successfully → ${newFile}`;
  } catch (err) {
    return `Error: ${err.message}`;
  }
}

// ------------------------------
// Export functions
// ------------------------------
module.exports = {
  processFileCallback,
  processFilePromise,
  processFileAsync,
};
