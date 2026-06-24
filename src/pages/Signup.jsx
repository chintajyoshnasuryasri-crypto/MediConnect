import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    toast.success("Signup Successful 🎉");

    navigate("/login");
  };

  return (
    <div
      style={{
        paddingTop: "140px",
        minHeight: "100vh",
        textAlign: "center",
        color: "white",
      }}
    >
      <h1>Create Account 💖</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          margin: "30px auto",
          background: "rgba(255,255,255,0.12)",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button className="book-btn">
          Signup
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

export default Signup;