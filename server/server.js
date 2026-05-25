import express from "express";

import http from "http";

import { Server } from "socket.io";

import cors from "cors";

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {

    console.log("User connected");
  
    socket.on("join-room", (roomId) => {
  
      socket.join(roomId);
  
      console.log("Joined room:", roomId);
  
      socket.on("drawing", (data) => {
  
        socket.to(roomId).emit("drawing", data);
  
      });
  
    });
  
  });

server.listen(5000, () => {

  console.log("Server running on port 5000");
});