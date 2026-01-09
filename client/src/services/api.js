const API_BASE_URL = "http://localhost:5000/api";

// Function to get the token from local storage
const getToken = () => localStorage.getItem("authToken");
// API request helper function
export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }
  return data;
};

// Auth API calls
export const authAPI = {
  signIn: async (credentials) => {
    const data = await apiRequest("/auth/signin", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    localStorage.setItem("authToken", data.token);
    return data;
  },
  signUp: async (userData) => {
    return await apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  },
  getProfile: async () => {
    return await apiRequest("/auth/getProfile");
  },
  signOut: () => {
    localStorage.removeItem("authToken");
  },
};
