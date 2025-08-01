import { useRef } from "react";
import http from "../api/https";

interface ProfileImageUploaderProps {
  currentImage: string | null;
  onUploadSuccess?: () => void;
}

const ProfileImageUploader = ({ currentImage, onUploadSuccess }: ProfileImageUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleProfileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      await http.post("/upload-profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Profile image updated successfully.");
      if (onUploadSuccess) onUploadSuccess();
    } catch (err) {
      console.error("Upload failed", err);
      alert("Image upload failed.");
    }
  };

  return (
    <div className="profile-pic text-center my-5">
      <img
        src={
          currentImage ||
          "https://i.pinimg.com/736x/b9/b5/fb/b9b5fbe0ce482fb220303222f70fcac0.jpg"
        }
        alt="Profile"
        onClick={handleProfileClick}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          border: "2px solid white",
          objectFit: "cover",
          cursor: "pointer",
        }}
        title="Click to upload new image"
      />
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
};

export default ProfileImageUploader;
