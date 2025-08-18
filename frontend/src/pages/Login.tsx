import { useState } from "react";
import { Container } from "react-bootstrap";
import EmpLogin from "../components/EmpLogin";
import UserLogin from "../components/UserLogin";
import "./Login.css";

export default function Login() {
  const [isEmp, setIsEmp] = useState(false);
  const [currentUserText, setCurrentUserText] = useState("Employee");
  // const navigate = useNavigate();
  // const user = getUserFromToken();

  // useEffect(() => {
  //   if (user) {
  //     navigate("/dashboard/profile");
  //   } else {
  //     navigate("/");
  //   }
  // }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login submitted");
  };

  const switchUser = () => {
    setIsEmp(!isEmp);
    setCurrentUserText(isEmp ? "employee" : "Admin/HR");
  };

  return (
<Container fluid className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#E8E4F3" }}>

      {isEmp ? (
        <EmpLogin onSwitch={switchUser} currentText={currentUserText} />
      ) : (
        <UserLogin
          onSwitch={switchUser}
          currentText={currentUserText}
          onSubmit={handleSubmit}
        />
      )}
    </Container>
  );
}
