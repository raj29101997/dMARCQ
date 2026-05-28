import { Server } from "socket.io";

export const initializeSocket = (server) => {

    const io = new Server(server, {
        cors: {
            origin: "*"
        }
    });

    globalThis.io = io;

    io.on("connection", (socket) => {

        const tenantId = socket.handshake.query.tenantId;

        socket.join(tenantId);

        console.log("Socket Connected");
    });
};