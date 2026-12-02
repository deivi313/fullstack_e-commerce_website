import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

const app = express();
const port = process.env.PORT || 4000;

connectCloudinary();

//middleware
app.use(express.json());
app.use(cors());

// siguro që DB është e lidhur para çdo kërkese
let dbReady = null;
app.use(async (req, res, next) => {
  try {
    if (!dbReady) dbReady = connectDB();
    await dbReady;
    next();
  } catch (err) {
    console.error("DB connection failed:", err.message);
    dbReady = null;
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

//api endpoints
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("API working");
});

// lokalisht niset normalisht, në Vercel jo
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log("Server started on port ", port);
  });
}

export default app;