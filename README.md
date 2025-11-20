# Node Assessment Project

## How to Setup and Run Your Project

### Prerequisites
- Node.js (v14 or higher recommended)
- Terminal or command prompt

### Steps
1. Clone or download the project folder.  
2. Navigate to the project directory:


cd node-assessment


 | File Name                   | Purpose                                                                                         
| `node_modules/`             | Installed npm packages.                                                                         |
| `data/`                     | Directory created by fileManager.js for storing files.                                          |
| `package.json`              | Node.js project configuration, scripts, and dependencies.                                       |
| `package-lock.json`         | Locked dependency tree for reproducible installs.                                               |
| `.env`                      | Environment variables for the project (not submitted).                                          |
| `.env.example`              | Template showing required environment variables (no actual values).                             |
| `.gitignore`                | Excludes `.env`, `node_modules`, and other files from git.                                      |
| `README.md`                 | Documentation for setup, running, and project structure.                                        |
| `welcome.js`                | Prints a welcome message, Node.js version, and current working directory.                       |
| `fileManager.js`            | Handles file system operations: create logs, append, read logs, create directories, list files. |
| `pathUtils.js`              | Provides path-related utilities: get extension, join paths, get absolute path, parse paths.     |
| `calculator.js`             | Implements basic arithmetic functions and a calculate function (CommonJS).                      |
| `mathUtils.js`              | Implements math utilities: isEven, isOdd, square, cube (CommonJS).                              |
| `main.js`                   | Demonstrates usage of calculator.js, mathUtils.js, and asyncFileHandler.js.                     |
| `user.mjs`                  | ES Module: User class, default export function to create users.                                 |
| `validator.mjs`             | ES Module: Functions to validate user data (name, age, email).                                  |
| `app.mjs`                   | Demonstrates creating and validating users using ES Modules.                                    |
| `config.js`                 | Loads environment variables using dotenv and exports a config object.                           |
| `styledOutput.js`           | Uses chalk to display styled console messages and a colorful menu.                              |
| `eventLoopDemo.js`          | Demonstrates event loop behavior and predicts output order.                                     |
| `asyncFileHandler.js`       | Provides file processing functions: Callbacks, Promises, Async/Await.                           |
| `EVENT_LOOP_EXPLANATION.md` | Explains event loop behavior with predicted output.                                             |
| `DEPENDENCIES.md`           | Explains semantic versioning, ^ in version numbers, dependencies vs devDependencies.            |
| `input.txt`                 | Sample input file to test async file processing.                                                |
                        |


Challenges Faced

Handling errors properly for asynchronous operations (Callbacks, Promises, Async/Await).

Ensuring compatibility between CommonJS and ES Modules.

Understanding the event loop behavior for eventLoopDemo.js.

The last question is very complex and diffcult to understand what we do
