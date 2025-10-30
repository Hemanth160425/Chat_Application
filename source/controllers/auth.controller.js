import User from "../models/user.model.js";
import { generateToken } from "../lib/utils.js";
import bcryptjs from "bcryptjs";

export const signup = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUser = await User.create({
            fullname,
            email,
            password: hashedPassword
        });

        if (newUser) {
            generateToken(newUser._id , res);
            await newUser.save();
            return res.status(201).json({ 
                id : newUser._id,
                fullname : newUser.fullname,
                email : newUser.email,
                profilePicture : newUser.profilePicture,
             });
         } else {
            return res.status(500).json({ message: "Failed to create user" });
        }

    } catch (error) {

    }
};

export const login = async (req, res) => {
    try {
        const { email , password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcryptjs.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        generateToken(user._id , res);
        await user.save();
        return res.status(200).json({ 
            id : user._id,
            fullname : user.fullname,
            email : user.email,
            profilePicture : user.profilePicture,
         });
    } catch (error) {
        return res.status(500).json({ message: "Failed to login" });

    }
};

export const logout = (req, res) => {
    try {
        res.cookie("token" , "" , {
            httpOnly : true,
            expires : new Date(0),
        });
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        return res.status(500).json({ message: "Failed to logout" });
    }
};

export const update = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcryptjs.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        generateToken(user._id , res);
        await user.save();
        return res.status(200).json({ 
            id : user._id,
            fullname : user.fullname,
            email : user.email,
            profilePicture : user.profilePicture,
         });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update" });
    }
};