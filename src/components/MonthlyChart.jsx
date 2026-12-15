import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function MonthlyChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "Kebiasaan selesai",
        data: data.values,
        backgroundColor: "rgba(56, 169, 232, 0.78)",
        borderColor: "#087DBB",
        borderWidth: 1,
        borderRadius: 7,
        barThickness: "flex",
        maxBarThickness: 18,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#24364B",
        titleColor: "#FFFFFF",
        bodyColor: "#FFFFFF",
        padding: 10,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        ticks: { color: "#718297", maxTicksLimit: 10, font: { size: 11 } },
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: { precision: 0, color: "#718297", stepSize: 1 },
        grid: { color: "rgba(36, 54, 75, 0.08)" },
      },
    },
  };

  return (
    <div className="monthly-chart">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default MonthlyChart;
