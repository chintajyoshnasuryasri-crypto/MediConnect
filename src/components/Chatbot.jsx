import { useState } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const getReply = () => {
    const msg = message.toLowerCase();

    if (msg.includes("doctor")) {
      return "We have Cardiologists, Dentists, Pediatricians, Dermatologists and Gynecologists.";
    }

    if (msg.includes("book")) {
      return "Go to Doctors page → Book Now → Select Date & Time.";
    }

    if (msg.includes("appointment")) {
      return "You can view appointments in Dashboard.";
    }

    return "Please ask about doctors, booking or appointments.";
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          width: "65px",
          height: "65px",
          borderRadius: "50%",
          border: "none",
          fontSize: "28px",
          cursor: "pointer",
          zIndex: 9999,
        }}
      >
        🤖
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            right: "20px",
            bottom: "95px",
            width: "320px",
            background: "white",
            padding: "20px",
            borderRadius: "20px",
            color: "black",
            zIndex: 9999,
          }}
        >
          <h3>MediConnect AI 🤖</h3>

          <input
            type="text"
            placeholder="Ask something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
            }}
          />

          <div
            style={{
              marginTop: "15px",
              background: "#f3f4f6",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            {message ? getReply() : "Ask me anything!"}
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;