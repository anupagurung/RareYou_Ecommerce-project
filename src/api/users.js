import axios from "axios";
const getAuthToken = () => {
  return localStorage.getItem("token") || "";
};

export const getUsers = async () => {
  try {
    const token = getAuthToken();
    const res = await axios.get("/api/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    console.error("Error fetching users:", error.response || error.message);
    return { success: false, data: [] };
  }
};

/**
 * Update a user's role
 * @param {string} userId - ID of the user to update
 * @param {string} newRole - 'user' | 'admin' | 'seller'
 * Returns: updated user data
 */
export const updateUserRole = async (userId, newRole) => {
  try {
    const token = getAuthToken();
    const res = await axios.patch(
      `/api/users/${userId}/role`,
      { role: newRole },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Error updating user role:", error.response || error.message);
    return { success: false };
  }
};
