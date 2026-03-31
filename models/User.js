//req mongoose
const mongoose = require("mongoose");
// create schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true, 
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);
//create model
const user = mongoose.model("user", userSchema);
//export
module.exports = user;
