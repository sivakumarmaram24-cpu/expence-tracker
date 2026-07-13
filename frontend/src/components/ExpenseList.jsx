function ExpenseList({
  expenses,
  setEditExpense,
  removeExpense,
}) {
  return (
    <div className="expense-list">
      <h2>Recent Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan="6">
                No Expenses Found
              </td>
            </tr>
          ) : (
            expenses.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>

                <td>₹{item.amount}</td>

                <td>{item.category}</td>

                <td>{item.type}</td>

                <td>
                  {new Date(item.date).toLocaleDateString()}
                </td>

                <td>
                  <button
                    onClick={() =>
                      setEditExpense(item)
                    }
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      removeExpense(item._id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;