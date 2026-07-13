import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function BarChartComponent({ expenses }) {

 
  const expenseItems = expenses.filter(
    (item) => item.type === "Expense"
  );

  const categoryTotals = {};

  expenseItems.forEach((item) => {
    if (categoryTotals[item.category]) {
      categoryTotals[item.category] += Number(item.amount);
    } else {
      categoryTotals[item.category] = Number(item.amount);
    }
  });

  const data = Object.keys(categoryTotals).map((category) => ({
    category,
    amount: categoryTotals[category],
  }));

  return (
    <div className="chart-box">

      <h2>Expenses by Category</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="amount"
            fill="#3b82f6"
            radius={[10, 10, 0, 0]}
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default BarChartComponent;