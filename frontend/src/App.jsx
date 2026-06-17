import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://13.201.122.9:5000/api")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch(() =>
        setData({
          message: "Could not connect to API",
          databaseTime: null,
        })
      );
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        color: "white",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          padding: "40px",
          borderRadius: "20px",
          width: "500px",
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        }}
      >
        <h1>🚀 Multi-Service Docker App</h1>
        <h2>React + Node.js + PostgreSQL</h2>

        <hr />

        <h3>{data ? data.message : "Loading..."}</h3>

        {data?.databaseTime && (
          <div>
            <p>✅ PostgreSQL is connected</p>
            <p>
              <strong>Database Time:</strong>
            </p>
            <p>{new Date(data.databaseTime).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
