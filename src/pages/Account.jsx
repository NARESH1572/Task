import { Card } from "../components/Card";
// import profileImg from "../assets/profile.png";
import "./Page.css";

export const Account = () => {
  return (
    <div className="page account">
      <div className="account-header">Account Settings</div>
      <Card
        img={profileImg}
        name="Marry Doe"
        email="Marry@Gmail.Com"
        content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      />
    </div>
  );
};
