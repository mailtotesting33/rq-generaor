import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react"; // ✅ use QRCodeCanvas

function App() {
  const [url, setUrl] = useState("");
  const qrRef = useRef();

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "qr-code.png";
    a.click();
  };

  return (
    <div style={{ textAlign: "center", padding: "50px", fontFamily: "Arial" }}>
      <h1>QR Code Generator</h1>
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "300px", padding: "10px", fontSize: "16px" }}
      />
      <div ref={qrRef} style={{ margin: "20px" }}>
        {url && <QRCodeCanvas value={url} size={256} />}
      </div>
      {url && (
        <button
          onClick={downloadQR}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Download QR
        </button>
      )}
    </div>
  );
}

export default App;
