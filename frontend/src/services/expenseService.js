import axios from "axios";

const API = "https://expense-tracker-backend-7zpj.onrender.com/api/expenses";

export const getExpenses = async () => {
  const res = await axios.get(API);
  return res;
};

export const addExpense = async (data) => {
  const res = await axios.post(API, data);
  return res;
};

export const updateExpense = async (id, data) => {
  return await axios.put(`${API}/${id}`, data);
};

export const deleteExpense = async (id) => {
  return await axios.delete(`${API}/${id}`);
};