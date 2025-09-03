import "./Card.css";

export const Card = ({ img, name, email, content }) => {
  return (
    <div className="card">
      <img src={img} alt={name} className="card-img" />
      <div className="card-content">
        <h2 className="card-name">{name}</h2>
        <p className="card-email">{email}</p>
        <p className="card-text">{content}</p>
      </div>
    </div>
  );
};
