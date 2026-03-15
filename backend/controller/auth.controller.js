import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { getToken } from "../config/token.js";

export const signUp = async (req, res) => {
  try {
    const { name, email, password} = req.body;

    // Check if user already exists
    const existEmail = await User.findOne({email})
    if(existEmail){
      return res.status(400).json({ message: "email already exists" });
    }

    // Basic validation
    if (!name || !email || !password ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword, 
    });

    // Generate token & set cookie
    const token = await getToken(user._id);
    res.cookie("token", token, {
      secure: false,
      sameSite: "lax", 
      path: "/",                      
      maxAge: 7 * 24 * 60 * 1000,
      httpOnly: true,
    });
    
    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Signup failed", error: error.message });
  }
};


export const signIn = async (req, res) => {
    try {
        
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User does not exist." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }

        const token = await getToken(user._id);
        res.cookie("token", token, {
            secure: false,
              sameSite: "lax",   
            maxAge: 7 * 24 * 60 * 1000,
            httpOnly: true
        });
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json(`sign in error ${error}`);
        
    }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,    
      sameSite: "lax",
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: `sign out error ${error}` });
  }
};