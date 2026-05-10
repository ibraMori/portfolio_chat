import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const api = axios.create({
    baseURL: API_URL
});

export async function getProjects() {
    const response = await api.get("/projects");
    return response.data;
}

export async function getSkills() {
    const response = await api.get("/skills");
    return response.data;
}

export async function getExperiences() {
    const response = await api.get("/experiences");
    return response.data;
}

export async function sendContactMessage(data) {
    const response = await api.post("/contact", data);
    return response.data;
}