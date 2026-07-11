import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Config/Config.jsx";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [Eerror, setEerror] = useState("");
  const [Perror, setPerror] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // Clear previous errors
    setEerror("");
    setPerror("");

    // Validation
    if (!email.trim()) {
      setEerror("Email is required");
      return;
    }

    if (!password.trim()) {
      setPerror("Password is required");
      return;
    }

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.data.data.token) {
        localStorage.setItem("token", response.data.data.token);

        setSuccess("Login successful ✅");

        setTimeout(() => {
          setSuccess("");
          navigate("/dashboard");
        }, 2000);
      }

    } catch (err) {
      if(err.response.data.message==="invalid email"){
        console.log("email invalid")
        setEerror("invalid email")

      }
       if(err.response.data.message==="invalid password"){
      setPerror("invalid password")
        
      }
      

    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-blue-100">

      <div className="w-96 rounded-lg bg-white p-8 shadow-lg">

        {success && (
          <div className="bg-green-100 text-green-700 p-2 rounded text-center mb-4">
            {success}
          </div>
        )}

        <h2 className="mb-6 text-center text-2xl font-bold text-blue-600">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">

          <label>
            Email:
          </label>

          {Eerror && (
            <span className="text-sm text-red-500">
              {Eerror}
            </span>
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEerror("");
            }}
            className="rounded border p-2"
            placeholder="Enter your email"
          />


          <label>
            Password:
          </label>

          {Perror && (
            <span className="text-sm text-red-500">
              {Perror}
            </span>
          )}

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPerror("");
            }}
            className="rounded border p-2"
            placeholder="Enter your password"
          />


          <button
            type="submit"
            className="rounded bg-blue-600 p-2 text-white hover:bg-blue-700"
          >
            Login
          </button>

        </form>


        <p className="mt-4 text-center">
          Don't have an account?{" "}

          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 font-semibold cursor-pointer"
          >
            Register Here
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;