import app from "./app";
import dotenv from "dotenv";
import connectDB from "./config/db";

dotenv.config(
// path: "./.env",
);
console.log("MONGO_URI:", process.env.MONGO_URI);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    server.on("error", (error) => {
      console.log("Server Error:", error);
      throw error;
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

