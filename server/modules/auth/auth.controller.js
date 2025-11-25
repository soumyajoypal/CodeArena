const { StatusCodes } = require("http-status-codes");
const authService = require("./auth.service");


const registerUser = async (req, res) => {
const userData = await authService.registerUser(req.body);
  res
    .status(StatusCodes.CREATED)
    .json({ data: userData, message: "User registered successfully!" });
};
const loginUser = async (req, res) => {
  const { username, password } = req.body;
  const { userData, token } = await authService.loginUser(username, password);
  res
    .status(StatusCodes.OK)
    .json({ data: userData, token, message: "User logged in successfully!" });
};

module.exports = {
  registerUser,
  loginUser,
};
