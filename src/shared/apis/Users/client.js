import Toaster from "@/shared/handlers/Custom/Toaster";
import axiosInstance from "@/shared/libs/axiosInstance";

export async function GetAllUsers() {
  try {
    const response = await axiosInstance.get(`/user/alluserdata`);
    return response?.data?.data || {};
  } catch (error) {
    console.log(error)
  }
}

export const DeleteAccount = async (id) => {
    try {
      const response = await axiosInstance.delete(`/user/${id}`);
      const data = response.data;
      if (data.status === "success") {
          Toaster({
          type: "success",
          text: "Account deleted successfully",
        });
        return true;
      } else {
        Toaster({
          type: "error",
          text: data.message || "Failed to delete account",
        });
        return
      }
    } catch (error) {
      console.error("Failed to delete account", error);
      Toaster({
        type: "error",
        text: "Error while deleting account",
      });
      return false
    }
  };

  export const UpdateUserDetailsData = async ({id,data}) => {
    try {
      const response = await axiosInstance.post(`/user/Details/${id}`, data);
      const responsedata = response.data;

      if (responsedata.status === 'success') {
        Toaster({ type: 'success', text: 'User details updated successfully' });
        return true;
      } else {
        Toaster({ type: 'error', text: responsedata.message || 'Failed to update user details' });
        return false;
      }
    } catch (err) {
      Toaster({ type: 'error', text: err.message });
      console.error(err);
      return false;
    }
  };

  export const UpdateUserData = async (id, email, encryptedPassword) => {
    try {
      const updateData = {};
      
      // Only add fields if they are provided
      if (email) {
        updateData.email = email;
      }
      
      if (encryptedPassword) {
        updateData.password = encryptedPassword;
      }

      const response = await axiosInstance.put(`/user/${id}`, updateData);

      const responsedata = response.data;
      if (responsedata.status === 'success') {
        Toaster({ type: 'success', text: 'User updated successfully' });
        return true;
      } else {
        Toaster({ type: 'error', text: responsedata.message || 'Failed to update user' });
        return false;
      }
    } catch (err) {
      Toaster({ type: 'error', text: err.response?.data?.message || err.message });
      console.error(err);
      return false;
    }
  };
  