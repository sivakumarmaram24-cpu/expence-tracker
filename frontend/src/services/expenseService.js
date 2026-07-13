import axios from "axios";

const API = "http://localhost:5000/api/expenses";

export const getExpenses = async () => {
  const res = await axios.get(API);
  return res;
};

export const addExpense = async (data) => {
  console.log("Sending:", data);
  const res = await axios.post(API, data);
  console.log("Response:", res.data);
  return res;
};

export const updateExpense = async (id, data) => {
  return await axios.put(`${API}/${id}`, data);
};

export const deleteExpense = async (id) => {
  return await axios.delete(`${API}/${id}`);
};