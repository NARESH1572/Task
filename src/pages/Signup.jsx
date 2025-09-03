


// import { Link } from "react-router-dom";
// import { Button } from "../components/Button";
// import { Heading } from "../components/Heading";
// import { Input } from "../components/Input";
// import { Radio } from "../components/Radio";
// import "./Page.css";

// export const Signup = () => {
//   return (
//     <div className="page signup">
//       <div className="signup-form">
//         <Heading content="Create your PopX Account" />
//         <Input label="Full Name" placeholder="Enter your Full Name" type="text" required />
//         <Input label="Phone Number" placeholder="Enter your Phone number" type="number" required />
//         <Input label="Email Address" placeholder="Enter your Email" type="email" required />
//         <Input label="Password" placeholder="Enter your Password" type="password" required />
//         <Input label="Company Name" placeholder="Enter your Company Name" type="text" />
//         <Radio name="agency" values={["Yes", "No"]} label="Are you an Agency?" required />
//       </div>
//       <Link to="/account">
//         <Button variant="primary" text="Create Account" />
//       </Link>
//     </div>
//   );
// };




import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { Input } from "../components/Input";
import { Radio } from "../components/Radio";
import "./Page.css";

export const Signup = () => {
  return (
    <div className="page signup">
      <div className="signup-form">
        <Heading content="Create your PopX Account" />
        <Input label="Full Name" placeholder="Enter your Full Name" type="text" required />
        <Input label="Phone Number" placeholder="Enter your Phone number" type="tel" required />
        <Input label="Email Address" placeholder="Enter your Email" type="email" required />
        <Input label="Password" placeholder="Enter your Password" type="password" required />
        <Input label="Company Name" placeholder="Enter your Company Name" type="text" />
        <Radio name="agency" values={["Yes", "No"]} label="Are you an Agency?" required />
      </div>
      <Link to="/account">
        <Button variant="primary" text="Create Account" />
      </Link>
    </div>
  );
};
