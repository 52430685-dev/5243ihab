import "./Card.css";
const Card = ({ src, title, text }) => {
  return (
    <div className="Card">
      <img src={src} alt="Error" />
      <div className="text">
        <h3 className="Card-title">{title}</h3>
        
        <p>{text}</p>
      </div>
    </div>
  );
};
export default Card;