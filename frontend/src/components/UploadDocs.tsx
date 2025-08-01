import React, { useState } from "react";
import http from "../api/https";

interface Props {
  onSuccess?: () => void;
}

const UploadDocs: React.FC<Props> = ({ onSuccess }) => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [aadharFile, setAadharFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (file: File | null) => void
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      setter(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!resumeFile || !aadharFile) {
      setMessage("Both resume and Aadhar files are required.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("aadhar", aadharFile);

    try {
      setUploading(true);
      setMessage("");

      const response = await http.post(
        "/employee/upload-docs",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true, 
        }
      );

      setMessage(response.data.message || "Upload successful.");
      if (onSuccess) onSuccess();
      setAadharFile(null)
      setResumeFile(null)
    } catch (error: any) {
      console.error("Upload error:", error);
      setMessage(error.response?.data?.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-4">
      <h5 className="mb-3">Upload Documents</h5>

      <div className="mb-3">
        <label className="form-label">Resume PDF</label>
        <input
          type="file"
          accept="application/pdf"
          className="form-control"
          onChange={(e) => handleFileChange(e, setResumeFile)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Aadhar PDF</label>
        <input
          type="file"
          accept="application/pdf"
          className="form-control"
          onChange={(e) => handleFileChange(e, setAadharFile)}
        />
      </div>

      <button
        className="btn btn-dark"
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Upload Documents"}
      </button>

      {message && <div className="mt-3 alert alert-info">{message}</div>}
    </div>
  );
};

export default UploadDocs;
