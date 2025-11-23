import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function registerUser({ firstName, lastName, email, password, phoneNumber, address, role = 'user' }) {
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  if (!password || password.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  // Create user
  const newUser = await User.create({ 
    firstName, 
    lastName, 
    email, 
    password, 
    phoneNumber, 
    address, 
    role 
  }); 

  const token = jwt.sign(
    { id: newUser._id, email: newUser.email, role: newUser.role }, 
    process.env.JWT_SECRET || "your_jwt_secret_key",
    { expiresIn: "7d" }
  );

  return {
    user: {
      id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      email: newUser.email,
      role: newUser.role,
      phoneNumber: newUser.phoneNumber,
      address: newUser.address
    },
    token,
  };
}

export async function loginUser({ email, password }) {
  if (!email || !password) throw new Error("Email and password are required");

  // Find user and include password field for checking
  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new Error("Invalid email or password");

  // Check password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "your_jwt_secret_key",
    { expiresIn: "7d" }
  );

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      phoneNumber: user.phoneNumber, 
      address: user.address,
      profileImage: user.profileImage
    },
    token,
  };
}

export async function updateUserProfile(userId, updateData) {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  if (updateData.firstName) user.firstName = updateData.firstName;
  if (updateData.lastName) user.lastName = updateData.lastName;
  if (updateData.phoneNumber) user.phoneNumber = updateData.phoneNumber;
  if (updateData.address) user.address = updateData.address;
  if (updateData.profileImage) user.profileImage = updateData.profileImage;

  if (updateData.newPassword && updateData.newPassword.length >= 8) {
    user.password = updateData.newPassword;
  }

  const updatedUser = await user.save();

  return {
    id: updatedUser._id,
    firstName: updatedUser.firstName,
    lastName: updatedUser.lastName,
    email: updatedUser.email,
    role: updatedUser.role,
    phoneNumber: updatedUser.phoneNumber,
    address: updatedUser.address,
    profileImage: updatedUser.profileImage
  };
}