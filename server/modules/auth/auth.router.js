const express = require("express");
const { loginUser, registerUser } = require("./auth.controller");
const authRouter = express.Router();

authRouter.post("/login", loginUser);
authRouter.post("/register", registerUser);

module.exports = authRouter;
