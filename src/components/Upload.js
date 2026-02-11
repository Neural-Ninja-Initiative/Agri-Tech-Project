import React, { useState, useEffect } from "react";

function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [news, setNews] = useState([]);
  const [tipIndex, setTipIndex] = useState(0);

  // 🌾 Rotating crop tips
  const cropTips = [
    "🌱 Rotate crops yearly to maintain soil nutrients.",
    "💧 Early morning watering prevents fungal diseases.",
    "☀️ 6+ hours sunlight improves crop immunity.",
    "🌿 Remove infected leaves immediately.",
    "🧪 Test soil once per season for best yield.",
  ];

  // 🔁 Rotate tips every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % cropTips.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 📰 Agriculture news (RSS workaround)
  useEffect(() => {
    fetch(
      "https://api.allorigins.win/raw?url=https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml"
    )
      .then((res) => res.text())
      .then((str) => {
        const parser = new window.DOMParser();
        const xml = parser.parseFromString(str, "text/xml");
        const items = xml.querySelectorAll("item");

        const headlines = Array.from(items)
          .slice(0, 5)
          .map((item) => item.querySelector("title").textContent);

        setNews(headlines);
      })
      .catch(() => setNews(["Unable to load news"]));
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleUpload = async () => {
    if (!image) return alert("Select an image");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Backend error");
    }

    setLoading(false);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >

      {/* 📰 News Bar */}
      <div className="absolute top-0 w-full bg-black/80 text-white text-sm p-2 z-10">
        <marquee>
          {news.length > 0
            ? news.map((n, i) => <span key={i} className="mr-10">📰 {n}</span>)
            : "Loading agriculture news..."}
        </marquee>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Glass card */}
      <div className="relative bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl p-6 w-full max-w-md text-center mt-12">

        <h1 className="text-xl md:text-2xl font-bold mb-4">
          🌱 Crop Disease Detection
        </h1>

        <input
          type="file"
          onChange={handleImageChange}
          className="mb-4 w-full"
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-40 mx-auto rounded-lg mb-4"
          />
        )}

        <button
          onClick={handleUpload}
          className="bg-green-600 text-white px-4 py-2 rounded-lg w-full hover:bg-green-700 transition"
        >
          {loading ? "Analyzing..." : "Predict Disease"}
        </button>

        {/* 🔄 Animated Loader */}
        {loading && (
          <div className="mt-4 animate-spin rounded-full h-8 w-8 border-4 border-green-600 border-t-transparent mx-auto"></div>
        )}

        {result && (
          <div className="mt-6 bg-green-50 p-4 rounded-lg text-sm md:text-base">
            <h2 className="font-semibold">
              Disease: {result.crop_disease}
            </h2>
            <p>Confidence: {result.confidence}%</p>
            <p>Treatment: {result.treatment}</p>
          </div>
        )}

      </div>

      {/* 🌾 Rotating crop tip card */}
      <div className="absolute bottom-4 bg-green-900/80 text-white px-6 py-3 rounded-lg text-sm md:text-base shadow-lg">
        {cropTips[tipIndex]}
      </div>

    </div>
  );
}

export default Upload;
