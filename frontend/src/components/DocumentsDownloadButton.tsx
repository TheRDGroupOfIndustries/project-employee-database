import React from "react";
import  "./DocumentDownloadButtons.css"
interface Props {
  resumeUrl?: string | null;
  aadhaarUrl?: string | null;
}

const DocumentDownloadButtons: React.FC<Props> = ({
  resumeUrl,
  aadhaarUrl,
}) => {
  return (
    <div className="d-flex gap-3 flex-wrap my-2">
      {resumeUrl && (
        <a
          href={resumeUrl}
          className="btn btn-theme"
          target="_blank"
          rel="noopener noreferrer"
          download="resume.pdf"
        >
          <i className="bi bi-download me-1"></i> Resume
        </a>
      )}

      {aadhaarUrl && (
        <a
          href={aadhaarUrl}
          className="btn btn-theme"
          target="_blank"
          rel="noopener noreferrer"
          download="aadhaar.pdf"
        >
          <i className="bi bi-download me-1"></i> Aadhaar
        </a>
      )}

      {!resumeUrl && !aadhaarUrl && <p>No documents uploaded yet.</p>}
    </div>
  );
};


export default DocumentDownloadButtons;


// const DocumentDownloadButtons: React.FC<Props> = ({
//   resumeUrl,
//   aadhaarUrl,
// }) => {
//   return (
//     <div className="d-flex gap-3 flex-wrap my-2">
//       {resumeUrl && (
//         <a
//           href={resumeUrl}
//           className="btn border border-dark btn-dark"
//           target="_blank"
//           rel="noopener noreferrer"
//           download="resume.pdf"
//         >
//           <i className="bi bi-download me-1"></i> Resume
//         </a>
//       )}

//       {aadhaarUrl && (
//         <a
//           href={aadhaarUrl}
//           className="btn border border-dark btn-dark"
//           target="_blank"
//           rel="noopener noreferrer"
//           download="aadhaar.pdf"
//         >
//           <i className="bi bi-download me-1"></i> Aadhaar
//         </a>
//       )}

//       {!resumeUrl && !aadhaarUrl && <p>No documents uploaded yet.</p>}
//     </div>
//   );
// };
