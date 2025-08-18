import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { loginEmployee } from "../api/auth";
import { useNavigate } from "react-router-dom";
import "./EmpLogin.css"; // ✅ Import CSS file

type Props = {
  onSwitch: () => void;
  currentText: string;
};

export default function EmpLogin({ onSwitch, currentText }: Props) {
  const [employeeCode, setEmployeeCode] = useState<string>("");
  const [errorMsg, setErrMsg] = useState<string>("");

  const navigate = useNavigate();

  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployeeCode(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginEmployee(employeeCode);
      localStorage.setItem("token", res.token);
      navigate("/dashboard/emp-dashboard");
      setEmployeeCode("");
    } catch (err: any) {
      console.error((err as Error).message);
      const backendMessage =
        err?.response?.data?.message || "Something went wrong";
      setEmployeeCode("");
      setErrMsg(backendMessage);
    }
  };

  return (
    <div className="emp-login-page" >
      <Card className="emp-login-card p-4">
        <Card.Body>
          <h4 className="mb-4 text-center emp-login-title">Login</h4>
          
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formEmpCode" className="mb-3">
              <Form.Label className="emp-login-label">Employee Code</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your employee code"
                name="empCode"
                value={employeeCode}
                onChange={handlechange}
                required
                className="emp-login-input"
              />
            </Form.Group>

            {errorMsg && (
              <p className="text-danger text-center mt-2 emp-login-error">
                {errorMsg}
              </p>
            )}

            <Button type="submit" className="emp-login-btn w-100">
              Login
            </Button>

            <hr className="emp-login-divider" />
          </Form>

          <p className="text-center emp-login-switch">
            Login as{" "}
            <button onClick={onSwitch} className="emp-login-link fancy-underline">
              {currentText}
            </button>
          </p>
        </Card.Body>
      </Card>
    </div>
  );
}


// import { useState } from "react";
// import { Form, Button, Card } from "react-bootstrap";
// import { loginEmployee } from "../api/auth";
// import { useNavigate } from "react-router-dom";

// type Props = {
//   onSwitch: () => void;
//   currentText: string;
// };

// export default function EmpLogin({ onSwitch, currentText }: Props) {
//   const [employeeCode, setEmployeeCode] = useState<string>("");
//   const [errorMsg, setErrMsg] = useState<string>("");

//   const navigate = useNavigate();

//   const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setEmployeeCode(e.target.value);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       const res = await loginEmployee(employeeCode);
//       localStorage.setItem("token", res.token);
//       navigate("/dashboard/emp-dashboard");
//       setEmployeeCode("");
//     } catch (err: any) {
//       console.error((err as Error).message);
//       const backendMessage =
//         err?.response?.data?.message || "Something went wrong";
//       setEmployeeCode("");
//       setErrMsg(backendMessage);
//     }
//   };

//   return (
//     <Card style={{ width: "22rem" }} className="p-4 shadow">
//       <Card.Body>
//         <h4 className="mb-4 text-center">Login</h4>
//         <Form onSubmit={handleSubmit}>
//           <Form.Group controlId="formEmpCode" className="mb-3">
//             <Form.Control
//               type="text"
//               placeholder="Employee Code"
//               name="empCode"
//               onChange={handlechange}
//               required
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


