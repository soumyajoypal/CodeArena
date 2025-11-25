const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide name"],
    trim: true,
  },
  username: {
    type: String,
    required: [true, "Please provide username"],
    validate: {
      validator: async function (username) {
        if (this.isModified("username")) {
          const user = await mongoose.models.User.findOne({
            username,
          });
          return !user || !user.isVerified || user._id.equals(this._id);
        }
        return true;
      },
      message: "Username already in use!",
    },
  },
  email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true,
    match: [
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Please provide a valid email!",
    ],
    validate: {
      validator: async function (email) {
        if (this.isModified("email")) {
          const user = await mongoose.models.User.findOne({ email });
          return !user || !user.isVerified || user._id.equals(this._id);
        }
        return true;
      },
      message: "Email already exists",
    },
  },
  password: {
    type: String,
    required: [true, "Please provide password"],
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcryptjs.genSalt(10);
  this.password = await bcryptjs.hash(this.password, salt);
});

userSchema.methods.checkPassword = async function (password) {
  return await bcryptjs.compare(password, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;
