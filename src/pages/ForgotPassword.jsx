function ForgotPassword() {
  return (
    <div
      style={{
        paddingTop: "140px",
        textAlign: "center",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>Forgot Password 🔑</h1>

      <div
        style={{
          maxWidth: "500px",
          margin: "30px auto",
          background: "rgba(255,255,255,0.12)",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <input
          type="email"
          placeholder="Enter Email"
          style={{
            width: "95%",
            padding: "15px",
            borderRadius: "10px",
            border: "none",
          }}
        />

        <br />
        <br />

        <button className="book-btn">
          Reset Password
        </button>

        <p>
          (UI Simulation Only)
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;