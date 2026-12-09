
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/students`;

const config = {
    withCredentials: true
};

// GET all students
export const getStudents = async () => {
    const response = await axios.get(API_URL, config);
    return response.data;
};

// ADD student
export const addStudents = async (student) => {
    const response = await axios.post(API_URL, student, config);
    return response.data;
};

// UPDATE student
export const updateStudents = async (id, student) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        student,
        config
    );
    return response.data;
};

// DELETE student
export const deleteStudents = async (id) => {
    const response = await axios.delete(
        `${API_URL}/${id}`,
        config
    );
    return response.data;
};

// REGISTER
export const registerStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/register`,
        student,
        config
    );
    return response.data;
};

// LOGIN
export const loginStudent = async (student) => {
    const response = await axios.post(
        `${API_URL}/login`,
        student,
        config
    );
    return response.data;
};

// PROFILE
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        config
    );
    return response.data;
};
