import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      toast.success("Login Successful ✅");
      navigate("/dashboard");
    } else {
      toast.error("Invalid Credentials ❌");
    }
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
      <h1>Login 🔐</h1>

      <form
        onSubmit={handleLogin}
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
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
          style={inputStyle}
        />

        <button className="book-btn">
          Login
        </button>

        <p style={{ marginTop: "15px" }}>
          Don't have an account?{" "}
          <Link to="/signup">
            Signup Here
          </Link>
        </p>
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

export default Login;