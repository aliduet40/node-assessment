// load environment variables form env file
require('dotenv').config()

const config = {
    port: process.env.PORT || 3000,
    app_name: process.env.APP_NAME,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    API: process.env.API_KEY
};

module.exports = config;

// APP_NAME = Node Assessment App
// PORT = 3000
// DB_HOST = localhost
// DB_USER = admin
// API_KEY = test_key_12345