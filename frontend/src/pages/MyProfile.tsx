import { useEffect, useState } from "react";
import { getUserFromToken } from "../utils/getUserFromToken";
import {
  getEmployee,
  updateEmployee,
  updateProfileImage,
} from "../api/employeeService";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { useNavigate } from "react-router-dom";
import UploadDocs from "../components/UploadDocs";
import "./MyProfile.css";

interface PopulatedRef {
  _id: string;
  name: string;
  title: string;
}

interface UserData {
  _id: string;
  fullName: string;
  email: string;
  empCode: string;
  department: string | PopulatedRef;
  role: string | PopulatedRef;
  employmentType: string;
  joiningDate: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  isManagement: boolean;
  profileImage: string | null;
}

interface UserUpdateDetails {
  fullName: string;
  email: string;
}

const MyProfile = () => {
  const [show, setShow] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean | string>(false);
  const [userUpdateDetails, setUserUpdateDetails] =
    useState<UserUpdateDetails>({
      fullName: "",
      email: "",
    });
  const [imageVersion, setImageVersion] = useState<number>(Date.now());
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const userToken = getUserFromToken();
      if (!userToken?.id) throw new Error("No user token or ID found.");
      const response = await getEmployee(userToken.id);
      const userData = response.data.user;

      setUser(userData);
      setUserUpdateDetails({
        fullName: userData.fullName,
        email: userData.email,
      });
    } catch (err: any) {
      console.error("Profile fetch error:", err);
      setError(err.message || "Failed to fetch profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (error && !loading) navigate("/");
  }, [error, loading, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserUpdateDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    const formData = new FormData();
    formData.append("profileImage", e.target.files[0]);

    try {
      const res = await updateProfileImage(formData);
      const imageUrl = res.data.imageUrl;

      setUser((prev) => (prev ? { ...prev, profileImage: imageUrl } : prev));
      setImageVersion(Date.now()); // Forces <img> to refresh via cache busting
    } catch (error) {
      console.error("Image upload error:", error);
      alert("Failed to upload profile image");
    }
  };

  const handleSubmit = async () => {
    try {
      if (!userUpdateDetails.fullName || !userUpdateDetails.email) {
        alert("Name and email are required.");
        return;
      }
      await updateEmployee(userUpdateDetails.fullName, userUpdateDetails.email);
      setUser((prev) =>
        prev
          ? {
              ...prev,
              fullName: userUpdateDetails.fullName,
              email: userUpdateDetails.email,
            }
          : prev
      );
      setShow(false);
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update profile");
    }
  };

  if (loading) {
    return <div className="loading-screen">Loading profile...</div>;
  }

  if (!user) {
    return <div className="no-profile-data">No profile data available.</div>;
  }

  return (
    <div className="container m-0 py-4">
      <div className="profile-container">
        <h1 className="text-center mb-4">My Profile</h1>

        {/* Profile picture */}
        <div className="profile-pic text-center my-4">
          <img
            src={
              user.profileImage
                ? `${user.profileImage}?v=${imageVersion}`
                : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"
            }
            alt="Profile"
            className="profile-img"
          />
          <div className="mt-3">
            <input
              id="profileImageInput"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="d-none"
            />
            <label htmlFor="profileImageInput" className="choose-image-btn">
              Choose Image
            </label>
          </div>
          <h4 className="my-3">{user.fullName}</h4>
        </div>

        {/* Profile Info Table */}
        <div className="w-100 px-2 py-3 table-responsive">
          <table className="table table-borderless w-100 m-0 profile-table">
            <tbody>
              <tr>
                <th className="text-end pe-4">Full Name</th>
                <td className="text-start ps-4">{user.fullName}</td>
              </tr>
              <tr>
                <th className="text-end pe-4">Email</th>
                <td className="text-start ps-4">{user.email}</td>
              </tr>
              <tr>
                <th className="text-end pe-4">Employee Code</th>
                <td className="text-start ps-4">{user.empCode}</td>
              </tr>
              <tr>
                <th className="text-end pe-4">Department</th>
                <td className="text-start ps-4">
                  {typeof user.department === "object"
                    ? user.department.name
                    : user.department}
                </td>
              </tr>
              <tr>
                <th className="text-end pe-4">Role</th>
                <td className="text-start ps-4">
                  {typeof user.role === "object"
                    ? user.role.title || user.role.name
                    : user.role || "N/A"}
                </td>
              </tr>
              <tr>
                <th className="text-end pe-4">Employee Type</th>
                <td className="text-start ps-4">{user.employmentType}</td>
              </tr>
              <tr>
                <th className="text-end pe-4">Date Of Join</th>
                <td className="text-start ps-4">
                  {new Date(user.joiningDate).toLocaleDateString()}
                </td>
              </tr>
              <tr>
                <th className="text-end pe-4">Status</th>
                <td className="text-start ps-4">{user.status}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Buttons */}
        <div className="mt-4 d-flex flex-wrap justify-content-center gap-2">
          <Button className="btn-edit btn-action" onClick={() => setShow(true)}>
            Edit
          </Button>
          <Button
            className="btn-accent btn-action"
            onClick={() => setShowUpload(true)}
          >
            Upload Docs
          </Button>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal animation show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formFullName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                value={userUpdateDetails.fullName}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={userUpdateDetails.email}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button className="btn-soft btn-action" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button className="btn-accent btn-action" onClick={handleSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Upload Docs Modal */}
      <Modal show={showUpload} onHide={() => setShowUpload(false)} centered>
        <Modal.Body>
          <UploadDocs />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default MyProfile;



// import { useEffect, useState } from "react";
// import { getUserFromToken } from "../utils/getUserFromToken";
// import {
//   getEmployee,
//   updateEmployee,
//   updateProfileImage,
// } from "../api/employeeService";
// import Button from "react-bootstrap/Button";
// import Form from "react-bootstrap/Form";
// import Modal from "react-bootstrap/Modal";
// import { useNavigate } from "react-router-dom";
// import UploadDocs from "../components/UploadDocs";

// // Type for populated references
// interface PopulatedRef {
//   _id: string;
//   name: string;
//   title: string;
// }

// interface UserData {
//   _id: string;
//   fullName: string;
//   email: string;
//   empCode: string;
//   department: string | PopulatedRef;
//   role: string | PopulatedRef;
//   employmentType: string;
//   joiningDate: string;
//   status: string;
//   createdAt: string;
//   updatedAt: string;
//   __v: number;
//   isManagement: boolean;
//   profileImage: string | null;
// }

// interface UserUpdateDetails {
//   fullName: string;
//   email: string;
// }

// const MyProfile = () => {
//   const [show, setShow] = useState(false);
//   const [showUpload, setShowUpload] = useState(false);

//   const [user, setUser] = useState<UserData | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<boolean | string>(false);
//   const [userUpdateDetails, setUserUpdateDetails] = useState<UserUpdateDetails>(
//     {
//       fullName: "",
//       email: "",
//     }
//   );
//   const [imageVersion, setImageVersion] = useState<number>(Date.now());

//   const navigate = useNavigate();

//   const fetchUser = async () => {
//     try {
//       const userToken = getUserFromToken();
//       if (!userToken?.id) throw new Error("No user token or ID found.");

//       const response = await getEmployee(userToken.id);
//       const userData = response.data.user;

//       setUser(userData);
//       setUserUpdateDetails({
//         fullName: userData.fullName,
//         email: userData.email,
//       });
//     } catch (err: any) {
//       console.error("Profile fetch error:", err);
//       setError(err.message || "Failed to fetch profile.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   useEffect(() => {
//     if (error && !loading) navigate("/");
//   }, [error, loading, navigate]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setUserUpdateDetails((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files?.length) return;

//     const formData = new FormData();
//     formData.append("profileImage", e.target.files[0]);

//     try {
//       const res = await updateProfileImage(formData);
//       const imageUrl = res.data.imageUrl;

//       setUser((prev) => (prev ? { ...prev, profileImage: imageUrl } : prev));
//       setImageVersion(Date.now()); // Forces <img> to refresh via cache busting
//     } catch (error) {
//       console.error("Image upload error:", error);
//       alert("Failed to upload profile image");
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       if (!userUpdateDetails.fullName || !userUpdateDetails.email) {
//         alert("Name and email are required.");
//         return;
//       }

//       await updateEmployee(userUpdateDetails.fullName, userUpdateDetails.email);

//       setUser((prev) =>
//         prev
//           ? {
//               ...prev,
//               fullName: userUpdateDetails.fullName,
//               email: userUpdateDetails.email,
//             }
//           : prev
//       );

//       setShow(false);
//     } catch (error) {
//       console.error("Update error:", error);
//       alert("Failed to update profile");
//     }
//   };

//   if (loading) {
//     return (
//       <div
//         className="d-flex justify-content-center align-items-center"
//         style={{ height: "100%" }}
//       >
//         Loading profile...
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="text-center pt-5 text-muted">
//         No profile data available.
//       </div>
//     );
//   }

//   return (
//     <div className="container m-0" style={{ textAlign: "center" }}>
//       <h1 className="pt-4">My Profile</h1>

//       <div className="profile-pic text-center my-5">
//         <img
//           src={
//             user.profileImage
//               ? `${user.profileImage}?v=${imageVersion}`
//               : "https://i.pinimg.com/736x/bc/c7/41/bcc7416a37b874426e201c2506056a1c.jpg"
//           }
//           alt="Profile"
//           style={{
//             width: "100px",
//             height: "100px",
//             borderRadius: "50%",
//             border: "2px solid white",
//             objectFit: "cover",
//           }}
//         />
//         <div className="mt-2">
//           <input
//             id="profileImageInput"
//             type="file"
//             accept="image/*"
//             onChange={handleFileChange}
//             style={{ display: "none" }}
//           />
//           <label
//             htmlFor="profileImageInput"
//             style={{
//               cursor: "pointer",
//               padding: "8px 16px",
//               backgroundColor: "#000000ff",
//               color: "#fff",
//               borderRadius: "5px",
//               fontSize: "14px",
//               display: "inline-block",
//             }}
//           >
//             Choose Image
//           </label>
//         </div>
//         <h5 className="my-3">{user.fullName}</h5>
//       </div>

//       <div
//         className="w-100 d-flex justify-content-center align-items-center px-4 py-2"
//         style={{
//           background: "#fff",
//           borderRadius: "16px",
//           boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//           maxWidth: "800px",
//           margin: "0 auto",
//         }}
//       >
//         <table className="table table-borderless w-100 m-0">
//           <tbody>
//             <tr>
//               <th className="text-end pe-4 w-50">Full Name</th>
//               <td className="text-start ps-4 fw-semibold">{user.fullName}</td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Email</th>
//               <td className="text-start ps-4 fw-semibold">{user.email}</td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Employee Code</th>
//               <td className="text-start ps-4 fw-semibold">{user.empCode}</td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Department</th>
//               <td className="text-start ps-4 fw-semibold">
//                 {typeof user.department === "object"
//                   ? user.department.name
//                   : user.department}
//               </td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Role</th>
//               <td className="text-start ps-4 fw-semibold">
//                 {typeof user.role === "object"
//                   ? user.role.title || user.role.name
//                   : user.role || "N/A"}
//               </td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Employee Type</th>
//               <td className="text-start ps-4 fw-semibold">
//                 {user.employmentType}
//               </td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Date Of Join</th>
//               <td className="text-start ps-4 fw-semibold">
//                 {new Date(user.joiningDate).toLocaleDateString()}
//               </td>
//             </tr>
//             <tr>
//               <th className="text-end pe-4">Status</th>
//               <td className="text-start ps-4 fw-semibold">{user.status}</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       <div className="m-3  update-btn text-center mx-4 d-flex flex-wrap justify-content-center">
//         <Button
//           className="mx-2 px-4"
//           variant="dark"
//           onClick={() => setShow(true)}
//         >
//           Edit
//         </Button>
//         <Button
//           className="mx-2 px-4"
//           variant="dark"
//           onClick={() => setShowUpload(true)}
//         >
//           Upload Docs
//         </Button>
//       </div>

//       <Modal animation={true} show={show} onHide={() => setShow(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Edit Profile</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3" controlId="formFullName">
//               <Form.Label>Full Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="fullName"
//                 value={userUpdateDetails.fullName}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3" controlId="formEmail">
//               <Form.Label>Email</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 value={userUpdateDetails.email}
//                 onChange={handleChange}
//               />
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShow(false)}>
//             Cancel
//           </Button>
//           <Button variant="primary" onClick={handleSubmit}>
//             Save Changes
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       <Modal show={showUpload} onHide={() => setShowUpload(false)}>
//         <Modal.Body>
//           <div className="">
//             <UploadDocs />
//           </div>
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default MyProfile;