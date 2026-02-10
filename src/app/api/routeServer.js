import { API_BASE_URL } from '@/shared/constants';
import { shiftNameBack } from '@/shared/handlers/helperFunctions';
import axios from 'axios';
import CryptoJS from 'crypto-js';

export async function GET(token) {
  try {
    const response = await axios.get(`${API_BASE_URL}/user/profile`, {}, { Authorization: `Bearer ${JSON.stringify(token)}` });
    const data = response?.data;
    return data;
  } catch (error) {
    console.error("Failed to fetch users", error);
    throw error;
  }
}

export async function SignUp(data) {
  try {
    const { email, phone, password } = data;
    const response = await axios.post(`${API_BASE_URL}/user/signupuser`, { email, phone, password });
    return response;
  } catch (error) {
    console.error("Failed to fetch user data", error);
    throw error;
  }
};

export async function Login(data) {
  try {
    const { phone, password } = data;
    const response = await axios.post(`${API_BASE_URL}/user/loginuser`, { phone, password });
    return response;
  } catch (error) {
    console.error("Failed to fetch user data", error);
    throw error;
  }
};

export async function fetchUserProfile(token) {
  try {
    const response = await axios.get(`${API_BASE_URL}/user/profile?subscriptionDetails=true&&userDetails=true`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response?.data;
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw error;
  }
};


// Fetch All Products

export async function GetAllProducts(queryParams) {
  try {
    const response = await axios.get(`${API_BASE_URL}/product/merchant`, {
      params: queryParams,
    })
    return response?.data
  } catch (error) {
    console.log(error)
  }
}

// Fetch Single Products

export async function GetProduct(productId) {
  try {
    const response = await axios.get(`${API_BASE_URL}/product/${productId}`)
    return response?.data
  } catch (error) {
    console.log(error)
  }
}

export async function otpSend(phone) {
  try {
    const response = await axios.post(`${API_BASE_URL}/otp/sendOtp`, { phone })
    return response?.data
  } catch (error) {
    return error.response?.data;
  }
}

export async function otpVerify(phone, otp) {
  try {
    const response = await axios.post(`${API_BASE_URL}/otp/verifyOtp`, { phone, otp })
    return response?.data
  } catch (error) {
    return error.response?.data;
  }
}

export async function forgotPassword(phone, newPassword) {
  try {
    const response = await axios.put(`${API_BASE_URL}/user/forgot/Password/${phone}`, { newPassword })
    return response?.data
  } catch (error) {
    return error.response?.data;
  }
}

// Get Auth Token from Request

export async function getAuthTokenFromRequest(cookies) {
  const cookieStore = await cookies();
  let sessionToken = cookieStore.get(shiftNameBack('token'))?.value;

  if (!sessionToken) {
    return null
  } else {
    const bytes = CryptoJS.AES.decrypt(sessionToken, process.env.NEXT_PUBLIC_COOKIE_STRING);
    const originalvalue = bytes.toString(CryptoJS.enc.Utf8);
    const token = JSON.parse(originalvalue);
    return token;
  }
}