import axios from "axios";
import { mockEmployees } from "./mockData";

const API_URL = import.meta.env.VITE_API_URL || "https://127.0.0.1:7071/api/Employee";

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

// TOGGLE THIS TO FALSE WHEN YOUR BACKEND IS RUNNING
const USE_MOCK_DATA = false;

// Simulated delay for realistic feel
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getAllEmployees = async () => {
    if (USE_MOCK_DATA) {
        await delay(500);
        // Retrieve from localStorage if available, else use default mock
        const stored = localStorage.getItem('mockEmployees');
        return { data: stored ? JSON.parse(stored) : mockEmployees };
    }
    return await axios.get(API_URL);
};

const getEmployeeById = async (id) => {
    if (USE_MOCK_DATA) {
        await delay(300);
        const stored = JSON.parse(localStorage.getItem('mockEmployees') || JSON.stringify(mockEmployees));
        const employee = stored.find(e => e.id === parseInt(id));
        return { data: employee };
    }
    return await axios.get(`${API_URL}/${id}`);
};

const createEmployee = async (data) => {
    if (USE_MOCK_DATA) {
        await delay(600);
        const stored = JSON.parse(localStorage.getItem('mockEmployees') || JSON.stringify(mockEmployees));
        const newEmployee = { ...data, id: stored.length + 1 };
        stored.push(newEmployee);
        localStorage.setItem('mockEmployees', JSON.stringify(stored));
        return { data: newEmployee };
    }
    return await axios.post(API_URL, data);
};

const updateEmployee = async (id, data) => {
    if (USE_MOCK_DATA) {
        await delay(400);
        const stored = JSON.parse(localStorage.getItem('mockEmployees') || JSON.stringify(mockEmployees));
        const index = stored.findIndex(e => e.id === parseInt(id));
        if (index !== -1) {
            stored[index] = { ...data, id: parseInt(id) }; // Ensure ID stays integer
            localStorage.setItem('mockEmployees', JSON.stringify(stored));
        }
        return { data: data };
    }
    return await axios.put(`${API_URL}/${id}`, data);
};

const deleteEmployee = async (id) => {
    if (USE_MOCK_DATA) {
        await delay(400);
        let stored = JSON.parse(localStorage.getItem('mockEmployees') || JSON.stringify(mockEmployees));
        stored = stored.filter(e => e.id !== parseInt(id));
        localStorage.setItem('mockEmployees', JSON.stringify(stored));
        return { data: { success: true } };
    }
    return await axios.delete(`${API_URL}/${id}`);
};

const EmployeeService = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};

export default EmployeeService;
