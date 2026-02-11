import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IndiaMap from "../components/IndiaMap";

function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const navigate = useNavigate();

  const cropData = {
    Rice: "Rice is India's largest food crop. Requires water-rich fields and humid climate.",
    Wheat: "Wheat grows in cool seasons and feeds a large part of India.",
    Sugarcane: "Sugarcane is a cash crop used for sugar & ethanol.",
    Cotton: "Cotton is a major fiber crop grown in black soil regions.",
    Maize: "Maize is used for food and animal feed."
  };

  const handleLogin = () => {
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (user === "farmer" && pass === "1234") {
        localStorage.setItem("auth", "true");
        navigate("/dashboard");
      } else {
        setError("Invalid username or password");
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >

      <div className="absolute inset-0 bg-black/40"></div>

      {/* LOGIN CARD */}
      <div className="relative bg-white/85 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md mx-auto text-center">

        <h2 className="text-2xl font-bold mb-2">🚜 Farmer Portal</h2>
        <p className="text-gray-600 mb-6">Login to access crop dashboard</p>

        <input
          placeholder="Username"
          className="border p-3 w-full mb-3 rounded-lg focus:ring-2 focus:ring-green-500"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 w-full mb-3 rounded-lg focus:ring-2 focus:ring-green-500"
          onChange={(e) => setPass(e.target.value)}
        />

        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <button
          onClick={handleLogin}
          className="bg-green-600 text-white px-4 py-3 w-full rounded-lg hover:bg-green-700 transition flex justify-center"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
          ) : "Login"}
        </button>
      </div>

      {/* TOP CROPS PANEL */}
      <div className="fixed md:absolute top-2 md:top-4 right-1/2 md:right-4 translate-x-1/2 md:translate-x-0 w-[95%] md:w-80 bg-white/90 backdrop-blur-md shadow-xl rounded-xl p-5 text-sm text-center">

        <h3 className="font-bold mb-2 text-green-700">
          🌾 Top Crops in India
        </h3>

        {Object.keys(cropData).map((crop) => (
          <button
            key={crop}
            onClick={() => setSelectedCrop(crop)}
            className="block w-full text-left mb-2 hover:text-green-600"
          >
            {crop}
          </button>
        ))}

        <img
          src="/india.png"
          alt="India map"
          className="w-full cursor-pointer rounded mt-3"
          onClick={() => setShowMap(true)}
        />

        <p className="text-xs mt-1">
          Click map to view crop patterns
        </p>
      </div>

      {/* FARMER SERVICES PANEL */}
      <div className="fixed md:absolute bottom-2 md:bottom-4 right-1/2 md:right-4 translate-x-1/2 md:translate-x-0 w-[95%] md:w-80 bg-white/90 backdrop-blur-md shadow-xl rounded-xl p-5 text-sm">

        <h3 className="font-bold mb-2 text-green-700">
          🌾 Farmer Services
        </h3>

        <a href="https://mahadbt.maharashtra.gov.in/farmer/Agrilogin/Agrilogin" target="_blank" rel="noreferrer" className="block mb-2 hover:text-green-600">
          <strong>Agri Loan MAHADBT</strong><br/>
          Apply for government subsidies
        </a>

        <a href="https://pmkisan.gov.in/farmerstatus.aspx" target="_blank" rel="noreferrer" className="block mb-2 hover:text-green-600">
          <strong>PM KISAN Portal</strong><br/>
          Check scheme payment status
        </a>

        <a href="https://www.mkisan.gov.in/Home/FarmerRegistration" target="_blank" rel="noreferrer" className="block hover:text-green-600">
          <strong>M KISAN Portal</strong><br/>
          Register for SMS alerts
        </a>
      </div>

      {/* CROP DETAILS MODAL */}
      {selectedCrop && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] md:w-96 shadow-xl text-center">
            <h2 className="font-bold text-lg mb-2">{selectedCrop}</h2>
            <p className="mb-4">{cropData[selectedCrop]}</p>
            <button
              onClick={() => setSelectedCrop(null)}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* INDIA MAP MODAL */}
      {showMap && <IndiaMap onClose={() => setShowMap(false)} />}

    </div>
  );
}

export default Login;
