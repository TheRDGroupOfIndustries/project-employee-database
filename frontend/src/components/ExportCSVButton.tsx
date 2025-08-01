import React from "react";
import http from "../api/https";

const ExportCsvButton = () => {
  const [downloading, setDownloading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleExport = async () => {
    setDownloading(true);
    setError("");
    setMessage(""); 

    try {
      const response = await http.get("/bulk/export", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "employees.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setMessage("CSV file downloaded successfully.");
    } catch (err) {
      setError("Failed to download CSV. Please try again.");
      console.error("❌ Download error:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-end">
      <button
        className="m-2 btn btn-light border border-1 border-dark me-2 px-4"
        onClick={handleExport}
        disabled={downloading}
      >
        {downloading ? "Downloading..." : "Export CSV"}
      </button>

      {message && <p className="text-success small mt-1 mb-0">{message}</p>}
      {error && <p className="text-danger small mt-1 mb-0">{error}</p>}
    </div>
  );
};

export default ExportCsvButton;
