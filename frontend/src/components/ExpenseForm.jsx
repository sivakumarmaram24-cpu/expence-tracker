import { useEffect, useState } from "react";

function ExpenseForm({ saveExpense, editExpense }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    type: "Expense",
  });

  useEffect(() => {
    if (editExpense) {
      setForm(editExpense);
    }
  }, [editExpense]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    saveExpense(form);

    setForm({
      title: "",
      amount: "",
      category: "",
      date: "",
      type: "Expense",
    });
  };

  return (
    <div className="form-box">
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <button type="submit">
          {editExpense ? "Update Expense" : "Add Expense"}
        </button>

      </form>
    </div>
  );
}

export default ExpenseForm;