import axios from "axios";

// Using relative path to leverage Vite proxy
const API_URL = "/api/UserProfile";

// Add a request interceptor for debugging
axios.interceptors.request.use(request => {
  console.log('Starting Request', request.method, request.url);
  return request;
});

axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response || error.message);
    return Promise.reject(error);
  }
);

const getProfile = async () => {
    return await axios.get(API_URL);
};

const updateProfile = async (data) => {
    return await axios.put(API_URL, data);
};

const UserService = {
  getProfile,
  updateProfile
};

export default UserService;
