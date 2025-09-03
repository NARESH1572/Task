// import AuthForm from "./AuthForm";

// function Login() {
//   return <AuthForm title="Login" buttonText="Login" />;
// }

// export default Login;


import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { Input } from "../components/Input";
import { Paragraph } from "../components/Paragraph";
import { useEffect, useState } from "react";
import "./Page.css";

export const Login = () => {
  const [disabled, setDisabled] = useState(true);
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setDisabled(!(user && password));
  }, [user, password]);

  return (
    <div className="page login">
      <div className="login-text">
        <Heading content="Signin to your PopX account" />
        <Paragraph content="Lorem ipsum dolor sit amet, consectetur adipiscing elit." />
      </div>
      <div className="login-form">
        <Input
          onChange={(e) => setUser(e.target.value)}
          placeholder="Enter email address"
          label="Email Address"
          type="email"
        />
        <Input
          placeholder="Enter password"
          label="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <Link to="/account">
          <Button disabled={disabled} variant="primary" text="Login" />
        </Link>
      </div>
    </div>
  );
};

