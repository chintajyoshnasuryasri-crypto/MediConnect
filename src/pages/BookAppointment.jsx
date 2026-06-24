import { useState } from "react";
import { toast } from "react-toastify";

function BookAppointment() {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      id: Date.now(),
      doctor,
      date,
      time,
      name,
      phone,
      email,
      status: "Upcoming",
    };

    const oldBookings =
      JSON.parse(localStorage.getItem("appointments")) || [];

    localStorage.setItem(
      "appointments",
      JSON.stringify([...oldBookings, booking])
    );

    toast.success("Appointment Booked Successfully ✅");

    setDoctor("");
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div
      style={{
        paddingTop: "140px",
        color: "white",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <h1>Book Appointment 📅</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "550px",
          margin: "30px auto",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(15px)",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
          style={inputStyle}
        >
          <option value="">Select Doctor</option>
          <option>Dr. Venkata Rao</option>
          <option>Dr. Lakshmi Priya</option>
          <option>Dr. Sandeep Kumar</option>
          <option>Dr. Anusha Reddy</option>
          <option>Dr. Ravi Teja</option>
          <option>Dr. Keerthi Devi</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={inputStyle}
        />

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
          style={inputStyle}
        >
          <option value="">Select Time Slot</option>
          <option>09:00 AM</option>
          <option>10:00 AM</option>
          <option>11:00 AM</option>
          <option>02:00 PM</option>
          <option>03:00 PM</option>
          <option>04:00 PM</option>
        </select>

        <button type="submit" className="book-btn">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "95%",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "none",
};

export default BookAppointment;