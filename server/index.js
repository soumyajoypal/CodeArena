const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const authRouter = require("./modules/auth/auth.router");
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use("/api/auth", authRouter);
app.use(errorHandler);

module.exports = app;
