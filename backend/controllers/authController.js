import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    const {username, password} = req.body;

    try{
        const existing = await User.findOne({username: username});
        if(existing) {
            return res.status(400).json({message: "User already registered"});
        }

        const salt = await bcrypt.genSalt(10);
        const hasedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({username: username, password: hasedPassword});

        await newUser.save();

        res.status(201).json({message: "User Created successfully"});

    }catch(err){
        res.status(500).json({message: err.message});
    }
};

export const login = async (req, res) => {
    const {username, password} = req.body;

    try{
        const existing = await User.findOne({username: username});
        if(!existing) {
            return res.status(400).json({message: "User already registered"});
        }
        

        const isMatch = await bcrypt.compare(password, existing.password);        
        if(!isMatch) {
            return res.status(400).json({message: "Invalid Credentials"});
        }
        
        const token = jwt.sign(
            {
                userId: existing._id,
                username: existing.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(201).json({"token": token, "UserId": existing._id});

    }catch(err){
        res.status(500).json({message: err.message});
    }
};