import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Config/Config.jsx";

const Register = () => {
  const navigate = useNavigate();

  const [Nerror, setNameerror] = useState("");
  const [Eerror, setEmailerror] = useState("");
  const [Perror, setPassworderror] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // Clear previous messages
    setNameerror("");
    setEmailerror("");
    setPassworderror("");
    setSuccess("");

    // Validation
    if (!name.trim()) {
      setNameerror("Name is required *");
      return;
    }

    if (!email.trim()) {
      setEmailerror("Email is required *");
      return;
    }

    if (!password.trim()) {
      setPassworderror("Password is required *");
      return;
    }

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      setSuccess("Register Successfully Done ✅");

      setTimeout(() => {
        setSuccess("");
        navigate("/");
      }, 3000);

    } catch (error) {
      console.log(error.response?.data);
      if(error.response.data.error==="user validation failed: email: Only Gmail addresses are allowed"){
        setEmailerror("Only Gmail addresses are allowed")
      }
    }
  };

  return (
    <div className="flex h-screen justify-center items-center bg-blue-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">

        {success && (
          <div className="bg-green-100 text-green-700 p-2 rounded text-center mb-4">
            {success}
          </div>
        )}

        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Register Now
        </h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-3">

          <label>
            Enter Your Name:
            <span className="text-red-500 text-xl">*</span>
          </label>

          {Nerror && (
            <span className="text-sm text-red-500">
              {Nerror}
            </span>
          )}

          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNameerror("");
            }}
            className="border rounded p-2"
            placeholder="Enter your name"
          />


          <label>
            Enter Your Gmail:
            <span className="text-red-500 text-xl">*</span>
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
              setEmailerror("");
            }}
            className="border rounded p-2"
            placeholder="Enter your email"
          />


          <label>
            Enter Password:
            <span className="text-red-500 text-xl">*</span>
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
              setPassworderror("");
            }}
            className="border rounded p-2"
            placeholder="Enter password"
          />


          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Register
          </button>

        </form>


        <p className="text-center mt-4">
          Already have an account?{" "}

          <span
            onClick={() => navigate("/")}
            className="text-blue-600 font-semibold cursor-pointer"
          >
            Login Here
          </span>

        </p>

      </div>
    </div>
  );
};

export default Register;