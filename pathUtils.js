// pathUtils.js
const path = require("path");

// 1. Get file extension
function getFileExtension(filePath) {
  return path.extname(filePath);
}

// 2. Join multiple path segments
function joinPaths(...segments) {
  return path.join(...segments);
}

// 3. Get absolute path
function getAbsolutePath(relativePath) {
  return path.resolve(relativePath);
}

// 4. Parse file path
function parseFilePath(filePath) {
  const parsed = path.parse(filePath);

  return {
    directory: parsed.dir,
    filename: parsed.name,
    extension: parsed.ext
  };
}

// Export functions
module.exports = {
  getFileExtension,
  joinPaths,
  getAbsolutePath,
  parseFilePath
};
