import axios from "axios";

// Base URL
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
    headers: {
        "Content-Type": "application/json"
    }
});


// Automatically attach JWT token to every protected request
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


// ========================================
// AUTH APIs
// ========================================

export const login = async (data) => {
    const res = await API.post("/auth/login", data);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    return res.data;
};

export const register = async (data) => {
    const res = await API.post("/auth/register", data);

    // Store credentials if registration also returns a token
    if (res.data.token) {
        localStorage.setItem("token", res.data.token);
    }

    if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
    }

    return res.data;
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};


// ========================================
// EMPLOYEE APIs
// ========================================

export const createEmployee = async (data) => {
    const res = await API.post("/employees", data);
    return res.data;
};

export const getAllEmployees = async () => {
    const res = await API.get("/employees");
    return res.data;
};

export const getEmployeeById = async (id) => {
    const res = await API.get(`/employees/${id}`);
    return res.data;
};

export const updateEmployee = async (id, data) => {
    const res = await API.put(`/employees/${id}`, data);
    return res.data;
};

export const deleteEmployee = async (id) => {
    const res = await API.delete(`/employees/${id}`);
    return res.data;
};


// ========================================
// ATTENDANCE APIs
// ========================================

export const markAttendance = async (type) => {
    const res = await API.post("/attendance/", { type });
    return res.data;
};

export const getAllAttendance = async () => {
    const res = await API.get("/attendance/");
    return res.data;
};

export const getMyAttendance = async () => {
    const res = await API.get("/attendance/my");
    return res.data;
};


// ========================================
// LEAVE APIs
// ========================================

export const applyLeave = async (data) => {
    const res = await API.post("/leaves", data);
    return res.data;
};

export const getAllLeaves = async () => {
    const res = await API.get("/leaves");
    return res.data;
};

export const getMyLeaves = async () => {
    const res = await API.get("/leaves/my");
    return res.data;
};

export const updateLeaveStatus = async (id, status) => {
    const res = await API.put(`/leaves/${id}/status`, { status });
    return res.data;
};


// ========================================
// ANNOUNCEMENT APIs
// ========================================

export const createAnnouncement = async (data) => {
    const res = await API.post("/announcements", data);
    return res.data;
};

export const getAnnouncements = async () => {
    const res = await API.get("/announcements");
    return res.data;
};


// ========================================
// TRAINING APIs
// ========================================

export const createTraining = async (data) => {
    const res = await API.post("/trainings/", data);
    return res.data;
};

export const getAllTrainings = async () => {
    const res = await API.get("/trainings/");
    return res.data;
};

export const getTrainingById = async (id) => {
    const res = await API.get(`/trainings/${id}`);
    return res.data;
};

export const updateTraining = async (id, data) => {
    const res = await API.put(`/trainings/${id}`, data);
    return res.data;
};

export const deleteTraining = async (id) => {
    const res = await API.delete(`/trainings/${id}`);
    return res.data;
};


// Export Axios instance if needed elsewhere
export default API;