

import User from "../models/user.model.js"
import bcrypt from "bcrypt"

export const createUser = async (req, res) => {
  try {
    const { firstName, lastName, role, city, email, phoneNumber, biologicalSex, languages, password } = req.body;
  if (!firstName || !lastName || !role || !city || !email || !phoneNumber || !biologicalSex || !password) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already registered" });

    
    const hashedPassword = await  bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      role,
      city,
      email,
      phoneNumber,
      biologicalSex,
      languages,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User created successfully",
      userId:user._id
    });
  } catch (error) {
    res.status(400).json({ message: "Error creating user", error: error.message });
  }
};