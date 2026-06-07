import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    // Demo Login
    localStorage.setItem("token", "demo-token");

    // Signup se save hua name lo
    const savedName =
      localStorage.getItem("userName") || "User";

    localStorage.setItem("userName", savedName);

    alert("Login Successful");

    navigate("/");
    window.location.reload();
  };

  return (
    <div className="form-container">
      <h2>Login</h2>

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
          required
        />

        <button type="submit">
          Login
        </button>
      </form>

      <p className="form-link">
        Don't have an account?
        <Link to="/signup"> Signup</Link>
      </p>
    </div>
  );
}

export default Login;