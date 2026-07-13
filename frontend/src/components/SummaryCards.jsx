function SummaryCards({ expenses }) {

  const income = expenses
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expense = expenses
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expense;

  return (
    <div className="cards">

      <div className="card income">
        <h4>Total Income</h4>
        <h2>₹{income}</h2>
      </div>

      <div className="card expense">
        <h4>Total Expense</h4>
        <h2>₹{expense}</h2>
      </div>

      <div className="card balance">
        <h4>Balance</h4>
        <h2>₹{balance}</h2>
      </div>

    </div>
  );
}

export default SummaryCards;