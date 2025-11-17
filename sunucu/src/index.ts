import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { mongooseConnect } from "./db";
import healthRouter from "./routes/health";
import userRouter from "./routes/user";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRouter);
app.use("/api/users", userRouter);
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await mongooseConnect();
  } catch (err) {
    console.warn("MongoDB bağlantısı başarısız, sunucu MongoDB olmadan devam ediyor...");
  }
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})();
