import express from "express";
import cors from "cors";
import listingRoutes from "./routes/listingRoutes.js";
import { connectDB } from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/listings", listingRoutes);

// Connect to MongoDB, then start the server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  });