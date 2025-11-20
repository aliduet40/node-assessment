const chalk = require("chalk");

function displayWelcome() {
  console.log(chalk.green("Welcome to the Application!"));
}

function displayError() {
  console.log(chalk.red("Error: Something went wrong!"));
}

function displayWarning() {
  console.log(chalk.yellow("Warning: Check your inputs!"));
}

function displayInfo() {
  console.log(chalk.blue("Info: System is running smoothly."));
}

function displayMenu() {
  console.log(chalk.cyan("\n========= MENU ========="));
  console.log(chalk.green("1. Start Application"));
  console.log(chalk.blue("2. View Information"));
  console.log(chalk.yellow("3. Settings"));
  console.log(chalk.red("4. Exit"));
  console.log(chalk.cyan("========================\n"));
}

module.exports = {
  displayWelcome,
  displayError,
  displayWarning,
  displayInfo,
  displayMenu,
};
