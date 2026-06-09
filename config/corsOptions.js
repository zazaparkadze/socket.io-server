import { allowedOrigins } from './allowedOrigins.js';

export const corsOptions = {

    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    corsSeccessStatus: 204,
    methods: ["GET", "POST"],
    credentials: true, // Allows cookies/headers if needed
  }
