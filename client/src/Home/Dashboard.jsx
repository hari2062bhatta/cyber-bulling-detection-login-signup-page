import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Config/Config.jsx";

const Dashboard = () => {
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [result, setResult] = useState(false);
  const [success, setSuccess] = useState("Login successful ✅");

  const handlePredict = (e) => {
    e.preventDefault();
  };

  const checktoken = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    try {
      await api.get("/auth/verify", {
        headers: {
          token,
        },
      });
    } catch (err) {
      console.log(err);
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  const checkHistory = async () => {
    console.log("button clicked");
  };

  useEffect(() => {
    checktoken();

    const interval = setInterval(() => {
      checktoken();
    }, 5 * 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full relative">

      {/* History Button */}
      <button
        onClick={checkHistory}
        className="absolute top-5 right-5 bg-gray-800 text-white px-5 py-2 rounded-md hover:bg-gray-700"
      >
        Check History
      </button>


      {/* Dashboard Content */}
      <div className="flex flex-col justify-center items-center gap-4 mt-20">

        <h1 className="text-2xl font-bold">
          This is User Dashboard
        </h1>

        {success && (
          <p className="text-green-600 font-semibold">
            {success}
          </p>
        )}

        <input
          placeholder="Enter text"
          className="h-10 border-2 border-black rounded w-1/3 px-2"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={handlePredict}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Predict
        </button>

      </div>

    </div>
  );
};

export default Dashboard;