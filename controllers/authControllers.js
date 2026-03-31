const User = require("../models/User");
const bcrypt = require("bcrypt");
// مكتبة لتشفير الباسورد
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { username, email, password , role} = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role
    });
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.status(201).json({ message: "User registered successfully", token,user:{
      username:user.username,
      _id:user._id,
      email:user.email
    } });
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // البحث عن المستخدم
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET, // هنا بستخدم السر اللي في .env
      { expiresIn: "1d" },
    );
    // زى كارنيه للدخول  السيرفر بعد كدا يعتمد عليه 

    res.json({ message: "Login successful", token }); // سمح بالدخول 
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
