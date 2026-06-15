const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

  

//signup
exports.signup = async (req, res) => {
    try {
        const { username, email, password, bio, gender, dateOfBirth } = req.body
          const dp = req.file ? req.file.filename : null;
        

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "user already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            bio,
            dateOfBirth,
            gender,
            dp,
            

        });
        res.status(201).json({
            success: true,
            message: "user created succesfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                bio: user.bio,
                gender: user.gender,
                dateOfBirth: user.dateOfBirth,
                dp: user.dp
            
            }
        })

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });

    }
}

//login

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ id: user._id }, "secretKey");

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Internal server error", error: err.message });
  }
};






