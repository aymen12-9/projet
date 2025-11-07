import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export async function getEmployees() {
  const res = await axios.get(`${API_BASE}/api/employes`);
  return res.data;
}

export async function addEmployee(employeeData: any) {
  const res = await axios.post(`${API_BASE}/api/employes`, employeeData);
  return res.data;
}

export async function updateEmployee(id: string, employeeData: any) {
  const res = await axios.put(`${API_BASE}/api/employes/${id}`, employeeData);
  return res.data;
}

export async function deleteEmployee(id: string) {
  const res = await axios.delete(`${API_BASE}/api/employes/${id}`);
  return res.data;
}
