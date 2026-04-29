require("dotenv").config({ path: require("path").join("src", ".env") });
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js");
const connectDb = require("./config/db");
const { protect } = require("./middleware/auth");
const ticketRoutes = require("./routes/ticketRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const app = express();
console.log("cwd:", process.cwd());


app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use("/api/tickets", ticketRoutes);
app.use("/api/auth", authRoutes);



console.log("CLIENT_URL:", process.env.CLIENT_URL);
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Backend is running" });
});


app.get("/api/me", protect, (req, res) => {
  res.json({ message: "Token valid", user: req.user });
});
const Port = process.env.PORT || 5050;

connectDb().then(()=>{
app.listen(Port, () => {
  console.log(`Server Running on http://localhost:${Port}`);
});});
