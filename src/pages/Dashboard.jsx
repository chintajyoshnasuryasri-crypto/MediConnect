import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";

function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("appointments")) || [];

    setAppointments(data);

    if (data.length > 0) {
      setTimeout(() => {
        alert(
          "🔔 Reminder: You have upcoming appointments!"
        );
      }, 3000);
    }
  }, []);

  const cancelAppointment = (id) => {
    const updated = appointments.filter(
      (appointment) => appointment.id !== id
    );

    setAppointments(updated);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );

    alert("Appointment Cancelled ❌");
  };

  const rescheduleAppointment = (id) => {
    const newDate = prompt(
      "Enter New Date (YYYY-MM-DD)"
    );

    if (!newDate) return;

    const updated = appointments.map(
      (appointment) =>
        appointment.id === id
          ? { ...appointment, date: newDate }
          : appointment
    );

    setAppointments(updated);

    localStorage.setItem(
      "appointments",
      JSON.stringify(updated)
    );

    alert("Appointment Rescheduled 🔄");
  };

  const downloadPDF = (appointment) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text(
      "MediConnect Appointment Receipt",
      20,
      20
    );

    doc.setFontSize(14);

    doc.text(
      `Patient Name: ${appointment.name}`,
      20,
      50
    );

    doc.text(
      `Doctor: ${appointment.doctor}`,
      20,
      65
    );

    doc.text(
      `Date: ${appointment.date}`,
      20,
      80
    );

    doc.text(
      `Time: ${appointment.time}`,
      20,
      95
    );

    doc.text(
      `Phone: ${appointment.phone}`,
      20,
      110
    );

    doc.text(
      `Email: ${appointment.email}`,
      20,
      125
    );

    doc.text(
      `Booking ID: ${appointment.id}`,
      20,
      140
    );

    doc.save(
      `Appointment-${appointment.id}.pdf`
    );
  };

  return (
    <div
      style={{
        paddingTop: "140px",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        My Appointments 📋
      </h1>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {appointments.length === 0 ? (
          <h2 style={{ textAlign: "center" }}>
            No Appointments Yet 😔
          </h2>
        ) : (
          appointments.map((appointment) => (
            <div
              key={appointment.id}
              style={{
                background:
                  "rgba(255,255,255,0.12)",
                backdropFilter: "blur(15px)",
                border:
                  "1px solid rgba(255,255,255,0.2)",
                borderRadius: "20px",
                padding: "25px",
                marginBottom: "25px",
              }}
            >
              <h2>{appointment.name}</h2>

              <p>
                👨‍⚕️ <strong>Doctor:</strong>{" "}
                {appointment.doctor}
              </p>

              <p>
                📅 <strong>Date:</strong>{" "}
                {appointment.date}
              </p>

              <p>
                ⏰ <strong>Time:</strong>{" "}
                {appointment.time}
              </p>

              <p>
                📧 <strong>Email:</strong>{" "}
                {appointment.email}
              </p>

              <p>
                📱 <strong>Phone:</strong>{" "}
                {appointment.phone}
              </p>

              <div
                style={{
                  marginTop: "20px",
                  background: "white",
                  padding: "10px",
                  display: "inline-block",
                  borderRadius: "12px",
                }}
              >
                <QRCodeCanvas
                  value={`
Patient: ${appointment.name}
Doctor: ${appointment.doctor}
Date: ${appointment.date}
Time: ${appointment.time}
Phone: ${appointment.phone}
                  `}
                  size={140}
                />
              </div>

              <br />
              <br />

              <button
                className="book-btn"
                onClick={() =>
                  downloadPDF(appointment)
                }
              >
                📄 Download Receipt
              </button>

              {" "}

              <button
                className="book-btn"
                onClick={() =>
                  rescheduleAppointment(
                    appointment.id
                  )
                }
              >
                🔄 Reschedule
              </button>

              {" "}

              <button
                className="book-btn"
                onClick={() =>
                  cancelAppointment(
                    appointment.id
                  )
                }
              >
                ❌ Cancel Appointment
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;