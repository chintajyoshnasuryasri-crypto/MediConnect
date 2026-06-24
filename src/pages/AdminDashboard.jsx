import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

  const data = {
    labels: [
      "Cardiology",
      "Dentist",
      "Pediatrics",
      "Dermatology",
      "Gynecology",
    ],
    datasets: [
      {
        label: "Appointments",
        data: [12, 8, 15, 7, 10],
      },
    ],
  };

  return (
    <div
      style={{
        paddingTop: "140px",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Admin Dashboard 📊
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div className="card">
          <h2>{appointments.length}</h2>
          <p>Total Appointments</p>
        </div>

        <div className="card">
          <h2>6</h2>
          <p>Doctors Available</p>
        </div>

        <div className="card">
          <h2>24/7</h2>
          <p>Support</p>
        </div>
      </div>

      <div
        style={{
          maxWidth: "800px",
          margin: "50px auto",
          background: "white",
          padding: "20px",
          borderRadius: "20px",
        }}
      >
        <Bar data={data} />
      </div>
    </div>
  );
}

export default AdminDashboard;