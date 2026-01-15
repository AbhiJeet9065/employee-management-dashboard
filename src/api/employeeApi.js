import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const signupApi = (data) => API.post("/users", data);

export const loginApi = (email, password) =>
  API.get(`/users?email=${email}&password=${password}`);

export const checkUserApi = (email) => API.get(`/users?email=${email}`);

export const getEmployeesApi = () => API.get("/employees");

export const addEmployeeApi = (data) => API.post("/employees", data);

export const updateEmployeeApi = (id, data) =>
  API.put(`/employees/${id}`, data);

export const deleteEmployeeApi = (id) => API.delete(`/employees/${id}`);
