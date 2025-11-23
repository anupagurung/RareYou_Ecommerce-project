import { registerUser, loginUser, updateUserProfile as updateUserProfileService } from "../services/authService.js";
import User from "../models/User.js"; 

// ====================== REGISTER ======================
export const register = async (req, res) => {
  try {
    const { user, token } = await registerUser(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: { user, token },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ====================== LOGIN ======================
export const login = async (req, res) => {
  try {
    const { user, token } = await loginUser(req.body);
    
    // IMPORTANT: Ensure we return the user object clearly
    res.status(200).json({
      success: true,
      message: "Login successful",
      token: token, // Sending token at root level for easier frontend access
      user: user,   // Sending user at root level
      data: { user, token }, // Keeping this for backward compatibility
    });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

// ====================== UPDATE PROFILE ======================
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id; 
    const updatedUser = await updateUserProfileService(userId, req.body);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

// ====================== GET USER PROFILE (NEW) ======================
// This fixes the 404 error on /api/auth/profile
export const getUserProfile = async (req, res) => {
  try {
    // req.user is added by the 'auth' middleware
    const user = await User.findById(req.user._id).select("-password"); 
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user: user, 
    });
  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};