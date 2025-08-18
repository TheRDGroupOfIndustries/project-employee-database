import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { loginUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
import "./UserLogin.css"; 

type Props = {
  onSwitch: () => void;
  currentText: string;
  onSubmit?: (e: React.FormEvent) => void;
};

export default function UserLogin({ onSwitch, currentText }: Props) {
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [errorMsg, setErrMsg] = useState<string>("");
const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginUser(userDetails.email, userDetails.password);
      localStorage.setItem("token", res.token);
      setUserDetails({ email: "", password: "" });
      navigate("/dashboard/admin-dashboard");
    } catch (err: any) {
      console.log((err as Error).message);
      const backendMessage =
        err?.response?.data?.message || "Something went wrong";
      setUserDetails({ email: "", password: "" });
      setErrMsg(backendMessage);
    }
  };

  return (
    <div className="login-page">
      <Card className="login-card p-4">
        <Card.Body>
          <h4 className="mb-4 text-center login-title">Login</h4>
          <Form onSubmit={handlesubmit}>
            <Form.Group controlId="formEmail" className="mb-3">
              <Form.Label className="login-label">Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                onChange={handleChange}
                className="login-input"
              />
            </Form.Group>

            <Form.Group controlId="formPassword" className="mb-3">
              <Form.Label className="login-label">Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                onChange={handleChange}
                className="login-input"
              />
            </Form.Group>

            {errorMsg && (
              <p className="text-danger text-center mt-2 login-error">
                {errorMsg}
              </p>
            )}

            <Button type="submit" className="login-btn w-100">
              Login
            </Button>
            <hr className="login-divider" />
          </Form>
          <p className="text-center login-switch">
            Login as{" "}
            <button onClick={onSwitch} className="login-link fancy-underline">
              {currentText}
            </button>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}


// import React, { useState } from "react";
// import { Form, Button, Card } from "react-bootstrap";
// import { loginUser } from "../api/auth";
// import { useNavigate } from "react-router-dom";

// type Props = {
//   onSwitch: () => void;
//   currentText: string;
//   onSubmit: (e: React.FormEvent) => void;
// };

// export default function UserLogin({ onSwitch, currentText }: Props) {
//   const [userDetails, setUserDetails] = useState<{
//     email: string;
//     password: string;
//   }>({
//     email: "",
//     password: "",
//   });

//   const navigate = useNavigate();
//   const [errorMsg, setErrMsg] = useState<string>("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setUserDetails((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handlesubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await loginUser(userDetails.email, userDetails.password);
//       localStorage.setItem("token", res.token);
//       setUserDetails({
//         email: "",
//         password: "",
//       });
//       navigate("/dashboard/admin-dashboard");
//       setUserDetails({
//         email: "",
//         password: "",
//       });
//     } catch (err: any) {
//       console.log((err as Error).message);
//       const backendMessage =
//         err?.response?.data?.message || "Something went wrong";
//       setUserDetails({
//         email: "",
//         password: "",
//       });
//       setErrMsg(backendMessage);
//     }
//   };

//   return (
//     <Card style={{ width: "22rem" }} className="p-4 ">
//       <Card.Body>
//         <h4 className="mb-4 text-center">Login</h4>
//         <Form onSubmit={handlesubmit}>
//           <Form.Group controlId="formEmail" className="mb-3">
//             <Form.Control
//               type="email"
//               name="email"
//               placeholder="Enter email"
//               required
//               onChange={handleChange}
//             />
//           </Form.Group>

//           <Form.Group controlId="formPassword" className="mb-3">
//             <Form.Control
//               type="password"
//               name="password"
//               placeholder="Password"
//               required
//               onChange={handleChange}
//             />
//           </Form.Group>

//           {errorMsg ? (
//             <p className="text-danger text-center mt-2">{errorMsg}</p>
//           ) : (
//             <p className="text-success text-center mt-2">{errorMsg}</p>
//           )}

//           <Button variant="secondary" type="submit" className="w-100">
//             Login
//           </Button>
//           <hr />
//         </Form>
//         <p className="text-center">
//           Login as{" "}
//           <button onClick={onSwitch} className="fancy-underline text-primary">
//             {currentText}
//           </button>
//         </p>
//       </Card.Body>
//     </Card>
//   );
// }

