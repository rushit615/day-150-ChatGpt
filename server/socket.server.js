
const cookie = require('cookie');
const { server } = require('socket.io');
const jwt = require('jsonwebtoken');
require('dotenv').config();


function initSocketServer(httpServer) {
    const io = new server(httpServer, {})
    io.on("connection", (socket) => {
        console.log("New User Connected");
    })
    io.on("disconnect", (socket) => {
        console.log("User Disconnected");
    })
    io.use((socket, next) => {
        const cookies = cookie.parse(socket.handshake.headers.cookie || '');
        console.log(cookies);

        if (!cookies.token) {
            return next(new Error("Unauthorized"))
        }
        //verify token
        try {
            const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET_KEY)
            socket.userId = decoded.id
            next();
        }
        catch (err) {
            return next(new Error("Unauthorized"))
        }io.on

    })
}
module.exports = initSocketServer;