import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import { allowedOrigins } from "./config/allowedOrigins.js";
import { connectDB } from "./lib/connectBD.js";
import Message from "./models/Message.js";
import mongoose from "mongoose";

import { corsOptions } from "./config/corsOptions.js";
import { credentials } from "./middleware/credentials.js";
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: corsOptions,
  maxHttpBufferSize: 1e8, // 100MB
});
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(credentials);

connectDB();
io.on("connection", (socket) => {
  console.log(`User connected,socket id : ${socket.id}`);

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room: ${roomId}`);
  });

  socket.on("greeting_message", (message, roomId) => {
    console.log(`Received greeting message ${message} roomId: ${roomId}`);
    // Broadcast to everyone in that room EXCEPT the sender

    if (roomId.includes("-")) {
      const reversedRoomId = roomId.split("-").reverse().join("-");
      socket.broadcast
        .to(reversedRoomId)
        .emit("greeting_message", message, roomId);
    } else {
      socket.broadcast.to(roomId).emit("greeting_message", message, roomId);
    }
  });

  socket.on("chat_file", async (filePayload) => {
    const { username, fileName, fileData, roomId } = filePayload;
    console.log(
      `Received file ${fileName} from ${username} for room ${roomId}`,
    );
    // Broadcast the file to everyone in that room EXCEPT the sender socket.broadcast

    io.to(roomId.split("-").reverse().join("-"))
      .to(roomId)
      .emit("chat_file", filePayload);
  });

  socket.on("chat_message", async (username, msg, roomId) => {
    try {
      await Message.create({
        body: msg,
        roomId: roomId,
        id: Date.now(),
        username: username,
      });

      // Broadcast message to everyone inside this room
      io.to(roomId)
        .to(roomId.split("-").reverse().join("-"))
        .emit("chat_message", username, msg);
    } catch (error) {
      console.error("Database save failed:", error);
    }
  });

  socket.on("leave_room", (roomId) => {
    socket.leave(roomId);
    console.log(`User ${socket.id} left room: ${roomId}`);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected, socket id : ${socket.id}`);
  });
});

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  server.listen(3500, () => {
    console.log("listening on *:3500");
  });
});
