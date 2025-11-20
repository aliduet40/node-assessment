// main.js

const calculator = require("./calculator");
const mathUtils = require("./mathUtils");
const styleOutput = require("./StyledOutput");
const fileManager = require("./fileManager");
const {
    getFileExtension,
    joinPaths,
    getAbsolutePath,
    parseFilePath
} = require("./pathUtils");

const fileHandler = require("./asyncFileHandler");
const testFile = "input.txt"; // Input file to process


// console.log("=== Calculator Module Demo ===");

console.log("Add:", calculator.add(10, 5));
console.log("Subtract:", calculator.subtract(20, 4));
console.log("Multiply:", calculator.multiply(3, 7));

try {
    console.log("Divide:", calculator.divide(10, 0)); // Error expected
} catch (error) {
    console.log("Error:", error.message);
}

// console.log("\n=== MathUtils Module Demo ===");

console.log("Is Even (10):", mathUtils.isEven(10));
console.log("Is Odd (7):", mathUtils.isOdd(7));
console.log("Square (5):", mathUtils.square(5));
console.log("Cube (3):", mathUtils.cube(3));


// console.log("\n=== StyledOutput Module Demo ===");

styleOutput.displayWelcome();
styleOutput.displayError();
styleOutput.displayWarning();
styleOutput.displayInfo();
styleOutput.displayMenu();

// console.log("\n=== fileManager Module Demo ===");
fileManager.createLogFile();
fileManager.appendLog("Log message from main.js");
fileManager.createDirectory();
fileManager.listFiles();
fileManager.readLogs();

console.log(getFileExtension("notes.txt"));
// Output: .txt

console.log(joinPaths("folder", "subfolder", "file.js"));
// Output example: folder/subfolder/file.js

console.log(getAbsolutePath("./pathUtils.js"));
// Outputs full absolute path

console.log(parseFilePath("C:/users/test/myFile.json"));


fileHandler.processFileCallback(testFile, (message) => {
    console.log(message);
    fileHandler.processFilePromise(testFile)
        .then((msg) => {
            console.log(msg);
            (async () => {
                const asyncMsg = await fileHandler.processFileAsync(testFile);
                console.log(asyncMsg);

                console.log("All file processing methods completed successfully.");
            })();
        })
        .catch(console.error);
});
