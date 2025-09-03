// import { Button } from "../components/Button";
// import { Heading } from "../components/Heading";
// import { Paragraph } from "../components/Paragraph";
// import { Link } from "react-router-dom";
// import "./Page.css";

// export const Home = () => {
//   return (
//     <div className="page home">
//       <div className="home-text">
//         <Heading content="Welcome to PopX" />
//         <Paragraph content="lorem ipsum dolor sit amet, consectetur adipiscing elit" />
//       </div>
//       <div className="home-buttons">
//         <Link to="/signup">
//           <Button variant="primary" text="Create Account" />
//         </Link>
//         <Link to="/login">
//           <Button variant="secondary" text="Already Registered? Login" />
//         </Link>
//       </div>
//     </div>
//   );
// };



import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { Paragraph } from "../components/Paragraph";
import { Link } from "react-router-dom";
import "./Page.css";

export const Home = () => {
  return (
    <div className="page home">
      <div className="home-content-bottom">
        <div className="home-text">
          <Heading content="Welcome to PopX" />
          <Paragraph content="lorem ipsum dolor sit amet, consectetur adipiscing elit" />
        </div>
        <div className="home-buttons">
          <Link to="/signup">
            <Button variant="primary" text="Create Account" />
          </Link>
          <Link to="/login">
            <Button variant="secondary" text="Already Registered? Login" />
          </Link>
        </div>
      </div>
    </div>
  );
};




