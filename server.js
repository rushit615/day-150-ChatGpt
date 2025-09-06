const app = require('./app');
const connectDB = require('./db/db');
require('dotenv').config();
const httpServer = require('http').createServer(app);
const initSocketServer = require('./server/socket.server');

connectDB();
initSocketServer(httpServer);
httpServer.listen(3000, () => {
    console.log("Server is running at port 3000");
});
