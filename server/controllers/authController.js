const User = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "your_secret_key";

// Register
const register = async (req, res) => {

    try {

        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.json({
                success: false,
                message: "User already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            email,
            password: hashedPassword,
            role: "student"
        });

        await user.save();

        res.json({
            success: true,
            message: "Registration Successful"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error"
        });

    }

};

// Login
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.json({
                success: false,
                message: "User Not Found"
            });

        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.json({
                success: false,
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email
            },
            SECRET_KEY,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            message: "Login Successful",
            token
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error"
        });

    }

};

module.exports = {
    register,
    login
};