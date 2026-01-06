import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const revenueData = [
  { month: "Jan", productA: 2400, productB: 1800 },
  { month: "Feb", productA: 3000, productB: 2200 },
  { month: "Mar", productA: 2800, productB: 2600 },
  { month: "Apr", productA: 3500, productB: 3000 },
];

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Monthly Revenue by Product</h2>

      <BarChart width={500} height={300} data={revenueData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />

        <Bar dataKey="productA" fill="#6366f1" />
        <Bar dataKey="productB" fill="#22c55e" />
      </BarChart>
    </div>
  );
}
