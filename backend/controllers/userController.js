const User = require("../models/User");

// Create a new user
const createUser = async (req,res) => {
    try {
        const {name,email,age} = req.body;
        const user = new User({name,email,age});
        await user.save();
        res.status(201).json(user);
    }
    catch (error) {
        res.status(400).json({message: error.message});
    }
}
module.exports = { createUser };