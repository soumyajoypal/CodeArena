const User = require("./auth.model");
const { BadRequestError } = require("../../errors");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

class AuthService {
  async registerUser(userData) {
    const { username, email } = userData;
    if (!username || !email) {
      throw new BadRequestError("Username and email are required");
    }
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      throw new BadRequestError("Username or email already in use");
    }
    const newUser = await User.create(userData);
    return newUser;
  }

  async loginUser(username, password) {
    if (!username || !password) {
      throw new BadRequestError("Username and password are required");
    }
    const user = await User.findOne({ username });
    if (!user) {
      throw new BadRequestError("Invalid credentials!");
    }
    const isPasswordValid = await user.checkPassword(password);
    if (!isPasswordValid) {
      throw new BadRequestError("Invalid credentials!");
    }
    const { password: _, ...userData } = user.toObject();
    const token = generateToken(user);
    return { userData, token };
  }
}

module.exports = new AuthService();
