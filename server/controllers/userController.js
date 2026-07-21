const User = require("../model/user");

// Get all users
const getUsers = async (req, res) => {
    try {

        const users = await User.find({}, "-password");

        res.json(users);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// Delete all users
const deleteAllUsers = async (req, res) => {

    try {

        await User.deleteMany({});

        res.json({
            success: true,
            message: "All users deleted"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};

module.exports = {
    getUsers,
    deleteAllUsers
};