import { useEffect, useState } from "react";
import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../services/expenseService";

import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [editExpense, setEditExpense] = useState(null);

  const loadExpenses = async () => {
    const res = await getExpenses();
    setExpenses(res.data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

 const saveExpense = async (data) => {
  console.log("saveExpense called");
  console.log(data);

  if (editExpense) {
    await updateExpense(editExpense._id, data);
    setEditExpense(null);
  } else {
    await addExpense(data);
  }

  loadExpenses();
};

  const removeExpense = async (id) => {
    await deleteExpense(id);
    loadExpenses();
  };

  return (
    <div className="container">
      <Navbar />

      <SummaryCards expenses={expenses} />

      <ExpenseForm
        saveExpense={saveExpense}
        editExpense={editExpense}
      />

      <div className="chart-container">
        <PieChart expenses={expenses} />
        <BarChart expenses={expenses} />
      </div>

      <ExpenseList
        expenses={expenses}
        setEditExpense={setEditExpense}
        removeExpense={removeExpense}
      />
    </div>
  );
}

export default Dashboard;