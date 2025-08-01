import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { loginEmployee } from "../api/auth";
import { useNavigate } from "react-router-dom";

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
    <Card style={{ width: "22rem" }} className="p-4 shadow">
      <Card.Body>
        <h4 className="mb-4 text-center">Login</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formEmpCode" className="mb-3">
            <Form.Control
              type="text"
              placeholder="Employee Code"
              name="empCode"
              onChange={handlechange}
              required
            />
          </Form.Group>
          {errorMsg ? (
            <p className="text-danger text-center mt-2">{errorMsg}</p>
          ) : (
            <p className="text-success text-center mt-2">{errorMsg}</p>
          )}
          <Button variant="secondary" type="submit" className="w-100">
            Login
          </Button>
          <hr />
        </Form>

        <p className="text-center">
          Login as{" "}
          <button onClick={onSwitch} className="fancy-underline text-primary">
            {currentText}
          </button>
        </p>
      </Card.Body>
    </Card>
  );
}
