import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function Dashboard() {
  const data = {
    labels: ["HR", "IT", "Finance", "Marketing"],
    datasets: [
      {
        data: [10, 25, 15, 20],
      },
    ],
  };

  return (
    <div className="container mt-5">
      <h2>Employee Distribution</h2>

      <div style={{ width: "400px" }}>
        <Pie data={data} />
      </div>
    </div>
  );
}

export default Dashboard;