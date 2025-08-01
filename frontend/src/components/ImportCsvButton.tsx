
import React, { useRef, useState } from "react";
import http from "../api/https";

const ImportCsvButton: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Basic file type check
    if (file.type !== "text/csv") {
      setError("Please select a valid CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setMessage("");
      setError("");

      const res = await http.post("/bulk/import", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(res.data?.message || "File uploaded successfully!");
      console.log("Upload response:", res.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Upload failed. Try again.");
      console.error("Upload error:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="ms-auto d-flex flex-column align-items-end">
      <input
        type="file" 
        accept=".csv"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <button
        className="m-2 btn btn-light border border-1 border-dark me-2 px-4"
        onClick={handleButtonClick}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Import CSV"}
      </button>

      {message && <p className="text-success small mt-1 mb-0">{message}</p>}
      {error && <p className="text-danger small mt-1 mb-0">{error}</p>}
    </div>
  );
};

export default ImportCsvButton;
