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

const getUsers = async (req,res) => {
    try{
        const users = await User.find();
        res.json(users);
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
}

const updateUser = async (req,res) => {
    try{
        const {id} = req.params;
        const updateUser = await User.findByIdAndUpdate(id , req.body, {new:true});
        res.json(updateUser);
    }
    catch (error) {
        res.status(400).json({message: error.message});
    }
}

const deleteUser = async (req,res) => {
    try {
        const {id} = req.params;
        await User.findByIdAndDelete(id);
        res.json({message: "User deleted successfully"});
    }
    catch (error) {
        res.status(500).json({message: error.message});
    }
}
module.exports = { createUser, getUsers, updateUser, deleteUser};